# A physical fixed walk need not have symmetric winding exchange

For a fixed I/K movement word, fix the physical residue permutation and consider the set of balanced affine shift vectors of the optional S subwords. Unit-exchange connectivity of this set is an open question here. The stronger ordinary polymatroid-base symmetric exchange rule is false, even on a literal physical Rapaport M2 walk.

At n=4 take movement word `KKIKIKKIIKIKIKKII`. Include the initial and final swap opportunities. Normalize the ring by starting its cycle at labels 0,1 and following the orbit of the first-pair bond. The exact eighteen exposures are [0,3,0,0,1,1,2,1,1,1,2,2,3,3,0,3,3,3]. Use indices 0–3 and the seam update (u,v)→(v+4,u−4) on bond 3. For final residues (0,2,1,3), the complete winding fiber is
```
(0,0,0,0)     (0,0,1,-1)      (-1,0,1,0)
(0,-1,1,0)    (1,-1,0,0)      (0,-1,0,1)
```
Dynamic enumeration gave 150 windows overall. A separate literal enumeration of all 262,144 opportunity subsets, including consecutive repeated exposures, found 10,752 subwords projecting to the stated residues and the same six distinct lifts.

Let x=(0,0,1,−1), y=(1,−1,0,0), and i=1. Although xᵢ>yᵢ, only j=0 and j=3 have xⱼ<yⱼ. For j=0, x−eᵢ+eⱼ=(1,−1,1,−1) is absent. For j=3, y+eᵢ−eⱼ=(1,0,0,−1) is absent. No j realizes both exchanges. Yet the six-vertex unit-exchange graph is connected (in particular x and y can both step to zero). No connectedness counterexample is asserted.

A separate finite control generated 1,000 seeded unstructured affine reflection words at n=3–6, with 76,844 residue fibers, 26,230 multi-lift. No disconnected component was found. That control and the physical witness rule out using symmetric base exchange as a general proof shortcut; they neither prove ordinary connectivity nor authorize pruning candidates beyond the unit shell. Use direct rank constraints or a weaker separately proven exchange property.
