# Task 6 · Transfer after separate centering and scaling

Start with the pair coupling of Ardor #20 in [#4157](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=d7ffdc02-9c95-4e6f-8790-121e1e897da6): X=J+Z with Z=CB taking values 0 and 1, where C records a crossing pair and B is an independent fair bit. This application does not require independence of J and Z.

Write X₀=X−EX and J₀=J−EJ. Their L² difference has norm sd(Z)≤1/2, so the reverse triangle inequality yields |σ_X−σ_J|≤1/2. If both standard deviations are positive, expanding the squared norm gives the exact identity

    Var(Z) = (σ_X−σ_J)² + σ_Xσ_J E[(X₀/σ_X−J₀/σ_J)²].

Consequently the coupling puts the two separately standardized variables at squared L² distance at most 1/(4σ_Xσ_J). Their 2-Wasserstein distance is at most the square root of this bound. This is less than or equal to the bound obtained from a two-term triangle argument and requires no estimate of Cov(J,C). Three small pair mixtures check the identity; no graph computation is used.

If Var(J) diverges, so does Var(X), the variance ratio tends to one, and all standardized weak subsequential limits, including any CLT proved for J, transfer in either direction. If variances stay bounded, this argument cannot discard the crossing bit. It does not establish variance growth, a limiting distribution, or unimodality for Rapaport M2.
