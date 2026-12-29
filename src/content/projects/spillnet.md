---
title: "SpillNet: direct and spillover effects with a graph neural network"
date: "2026-11-17"
description: "A dual-branch graph neural network that estimates the direct effect of an area's own treatment and the spillover effect of treatment in neighbouring areas. An example on synthetic data with known effects runs without restricted data."
external_url: "https://github.com/ShujuanChen/SpillNet"
image: "/images/covers/proj-spillnet.webp"
---
SpillNet is the model of the study *Estimating direct and spillover effects of urban interventions with a graph neural network*. A local branch learns from each area's own covariates and a neighbourhood branch learns from its neighbours through the network. Four outcome heads predict the potential outcomes under each combination of own treatment and neighbouring exposure, and the direct and spillover effects are estimated jointly from them.

**Links:** [GitHub](https://github.com/ShujuanChen/SpillNet)
