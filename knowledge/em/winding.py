"""Balanced six-belt concentrated winding phasors; geometric pitch factor separate.

Self-checked analytical utility, T5 pending peer review. Does not certify parallel
paths, harmonic cancellation, unbalanced magnetic pull or physical routing.
"""
import math
import numpy as np


def winding(Q, poles):
    """Six 60-degree phase belts; exact phasor balance check, no lookup table."""
    theta=np.arange(Q)*math.pi*poles/Q
    best=None
    for offset in np.linspace(0,math.pi/3,121,endpoint=False):
        belt=np.floor(((theta-offset+math.pi/6)%(2*math.pi))/(math.pi/3)).astype(int)%6
        phase=np.array([0,2,1,0,2,1])[belt]
        sign=np.where(belt%2==0,1,-1)
        n=np.bincount(phase,minlength=3)
        if not np.all(n==Q/3): continue
        z=np.array([np.sum(sign[phase==k]*np.exp(1j*theta[phase==k])) for k in range(3)])
        balance=max(abs(z[1]/z[0]-np.exp(2j*math.pi/3)),abs(z[2]/z[0]-np.exp(4j*math.pi/3)))
        if balance>1e-9: continue
        kd=abs(z[0])/(Q/3)
        result=dict(kd=float(kd),kw_standard_full_slot=float(kd*abs(math.sin(math.pi*poles/(2*Q)))),
                    phase=phase.tolist(),sign=sign.tolist(),balance_residual=float(balance),
                    pull_symmetry_order=math.gcd(Q,poles),parallel_warning='series only until harmonic EMF equality checked')
        if best is None or kd>best['kd']: best=result
    return best

