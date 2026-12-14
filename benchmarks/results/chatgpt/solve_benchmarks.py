"""Independent analytical benchmark solutions; run with the pinned CAD Python."""
from pathlib import Path
import json, time, math
import numpy as np
from scipy.optimize import brentq, minimize_scalar
ROOT=Path(__file__).resolve().parent
MODEL='GPT-6 (Codex; exact runtime model ID unavailable)'
def save(key, values, units, method, conv, start, assumptions):
 p=ROOT/key; p.mkdir(exist_ok=True)
 p.joinpath('result.json').write_text(json.dumps(dict(value=values,unit=units,method=method,wall_s=time.perf_counter()-start,model=MODEL,convergence=conv,assumptions=assumptions),indent=2)+'\n')
# B001: scalar potential sinh(k*y) in magnet, sinh(k*(g-y)) in air.
# Continuity of potential and normal B at hm determines each harmonic.
t=time.perf_counter(); tau=.012; hm=.003; air=.006; yair=.003; mur=1.05; Br=1.2

def harmonics(count):
 n=np.arange(1,2*count,2); k=n*np.pi/tau
 rem=4*Br/(np.pi*n)*np.sin(n*np.pi*.8/2)
 return n,rem*np.cosh(k*(air-yair))/(np.cosh(k*air)+mur/np.tanh(k*hm)*np.sinh(k*air))
def peak(count):
 n,b=harmonics(count)
 phase=np.linspace(0,2*np.pi,20001)
 v=np.cos(np.outer(phase,n))@b
 i=int(np.argmax(v)); dx=phase[1]
 opt=minimize_scalar(lambda x:-np.dot(np.cos(n*x),b),bounds=(phase[i]-dx,phase[i]+dx),method='bounded',options={'xatol':1e-14})
 return float(-opt.fun)
fund=float(harmonics(1)[1][0]); peaks=[peak(n) for n in (5,10,20,40)]
save('B-001',dict(B_y_fund_T=fund,B_y_peak_T=peaks[-1],Kt_Nm_per_A=28*fund*.012*.02674),dict(B_y_fund_T='T',B_y_peak_T='T',Kt_Nm_per_A='N m/A'),'Fourier scalar-potential layered solution',dict(odd_harmonic_counts=[5,10,20,40],peak_T=peaks,last_delta_T=abs(peaks[-1]-peaks[-2])),t,['Linear 2D slab; uniform recoil permeability 1.05 in the magnet layer including interpole portions; square remanence zero in interpole portions. If physical interpole air permeability must be resolved, this layer idealization requires a separate solution.','Infinite-permeability backs; no saturation or losses in this prescribed magnetostatic benchmark. Dissipation: 0 W at open circuit; resistance not supplied for loaded copper loss.','Benchmark explicitly prescribes one mean-radius slice and Lorentz Kt; no machine-level torque or FEA claim.'])
# B002: plane-strain Hertz, pressure p0 sqrt(1-(x/b)^2).
# On axis u=z/b, sigma_x/p0=-( (1+2u²)/sqrt(1+u²)-2u ),
# sigma_z/p0=-1/sqrt(1+u²), sigma_y=nu*(sigma_x+sigma_z).
t=time.perf_counter(); E=210e9; nu=.3; R=.0015; force=400.; length=.005
Estar=1/(2*(1-nu**2)/E); b=math.sqrt(4*force*R/(math.pi*length*Estar)); p0=2*force/(math.pi*b*length)
def shear(u):
 sx=-((1+2*u*u)/math.sqrt(1+u*u)-2*u); sz=-1/math.sqrt(1+u*u); sy=nu*(sx+sz)
 return (max(sx,sy,sz)-min(sx,sy,sz))/2
opt=minimize_scalar(lambda u:-shear(u),bounds=(0,5),method='bounded',options={'xatol':1e-13}); u=float(opt.x)
save('B-002',dict(half_width_mm=b*1000,p_max_MPa=p0/1e6,tau_max_MPa=shear(u)*p0/1e6,z_tau_max_mm=u*b*1000),dict(half_width_mm='mm',p_max_MPa='MPa',tau_max_MPa='MPa',z_tau_max_mm='mm'),'Hertz line contact plus optimization of three principal stresses on axis',dict(force_reconstruction_N=p0*math.pi*b*length/2,optimal_z_over_b=u,shear_over_p0=shear(u),optimizer_success=bool(opt.success)),t,['Frictionless elastic half-spaces, plane strain; finite-length edge effects excluded; static dissipation 0 W.'])
# B003: theta=sum A_n cos(lambda_n x/L) exp(-lambda_n² Fo),
# lambda tan(lambda)=Bi, A=4sin(lambda)/(2lambda+sin(2lambda)).
t=time.perf_counter(); L=.006; k=1.; rho=1850.; cp=1100.; h=25.; Bi=h*L/k; diffus=k/(rho*cp)
roots=np.array([brentq(lambda x:x*math.tan(x)-Bi,n*math.pi+1e-10,n*math.pi+math.pi/2-1e-10,xtol=1e-14) for n in range(80)])
coeff=4*np.sin(roots)/(2*roots+np.sin(2*roots))
def temperature(x,t,count=80):
 return 25+95*np.sum(coeff[:count]*np.cos(roots[:count]*x/L)*np.exp(-roots[:count]**2*diffus*t/L**2))
def cooling_time(count): return brentq(lambda t:temperature(0,t,count)-60,1,5000,xtol=1e-10)
conv=[dict(terms=n,center_C=float(temperature(0,60,n)),surface_C=float(temperature(L,60,n)),time_s=cooling_time(n)) for n in (5,10,20,80)]
save('B-003',dict(T_center_60s_C=float(temperature(0,60)),T_surface_60s_C=float(temperature(L,60)),t_to_60C_center_s=cooling_time(80)),dict(T_center_60s_C='degC',T_surface_60s_C='degC',t_to_60C_center_s='s'),'Robin/Neumann eigenfunction expansion',dict(series=conv,max_eigenvalue_residual=float(np.max(np.abs(roots*np.tan(roots)-Bi)))),t,['Constant properties, no internal heat generation (0 W); heat rejection at 60 s is h*(T_surface-25) W/m². Total watts require slab area, not specified.'])
