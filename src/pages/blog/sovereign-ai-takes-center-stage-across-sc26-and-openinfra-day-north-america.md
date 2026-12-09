---
templateKey: blog-post
title: Sovereign AI Takes Center Stage Across SC26 and OpenInfra Day North America
author: Kendall Nelson
date: 2026-12-02T18:04:00.167Z
category:
  - value: category-h2Ztx9rpD
    label: Community
hidePost: false
seo:
  description: "In Chicago, HPC and cloud-native communities converged on a shared
    truth: Digital Sovereignty for AI requires open, vendor-neutral stacks—and
    shared community education to run them."
  title: Sovereign AI Takes Center Stage Across SC26 and OpenInfra Day North America
  url: https://openinfra.org/blog/sc26-and-openinfra-day-na
  twitterUsername: "@openinfradev"
---
Last month in Chicago, the divide between high-performance computing (HPC) and cloud-native infrastructure narrowed as SC26 (November 15–20) ran alongside OpenInfra Day North America 2026 (November 17). Across both venues, one urgent priority anchored the conversation: Sovereign AI.

National labs, universities, and open source operators converged on a shared reality: true Digital Sovereignty for AI isn't just about where servers physically reside. It requires architectural optionality, vendor-neutral tooling from bare metal to the federation layer, multi-tenant AI security, and the operational talent to sustain them.

### Engineering "Sovereign AI by Design" at SC26

At SC26’s Sovereign AI Supercomputing Cloud Workshop and across the Open Source, and Sovereign Infrastructure for AI and HPC and DOE Trusted Research Environments (TRE) BoFs speakers unpacked how open stacks protect Sovereign AI environments from vendor lock-in:

* Bare-Metal & Workload Portability: Utz-Uwe Haus (HPE EMEA Research Lab) showed how OpenCUBE builds sovereign HPC and AI clusters from offline, vendor-neutral rack provisioning (using Talos Linux, OpenCHAMI, KubeVirt, Ceph, and Lustre) while Generic Lazy OpenMP Offloading lets a single binary run across x86_64, AArch64, and RISC-V targets at runtime. Complementing this, Helena Vela Beltran (Do IT Now / MultiXscale) demonstrated how EESSI provides a vendor-neutral scientific software stack (PyTorch, TensorFlow, GROMACS) across heterogeneous HPC and cloud hardware.
* Decoupling AI Inference from Rigid Platforms: Travis Cotton (Los Alamos National Laboratory) emphasized that finite budgets require running mixed compute across Slurm and Kubernetes. Running OpenCHAMI’s microservices natively on Kubernetes while keeping bare-metal provisioning decoupled from any single Kubernetes distribution ensures Sovereign AI hardware strategies aren't dictated by today's workload platform.
* Sovereignty Above the Scheduler: Ilja Livenson (OpenNode) noted that migrating users, compliance vetting, and funding allocations is far harder than swapping schedulers. Already in production across EuroHPC, LUMI, and UK AIRR, Waldur centralizes federated AI/HPC allocations while keeping enforcement (QoS, quotas, and local LiteLLM or Slurm policies) strictly sovereign to each site.
* National AI Sovereignty & Multi-Tenant Security: Toshihiro Hanawa (The University of Tokyo) detailed how Japan’s Second AI Basic Plan elevates open "AI Sovereignty" to a national priority—scaling shared AI-for-Science GPU capacity (such as RIKEN's 1,600-Blackwell-GPU RIKYU system) more than tenfold by FY2030. Because persistent AI services and research agents break traditional shared-kernel HPC security, RIKYU is adopting Trusted Execution Environments (TEEs) and cloud-style multi-tenant isolation. Meanwhile, production stacks like Cambridge Sovereign AI & HPC, BriCS / Isambard-AI (~6,000 users), Austria’s MUSICA (1,328 GPUs), and Jetstream2 demonstrated how OpenStack, Kubernetes, Ceph, Lustre, and SONiC deliver end-to-end optionality.

### Cloud-Native Sovereign AI at OpenInfra Day North America

Just across the skybridge at OpenInfra Day North America 2026, a lot of the themes of SC 26 were just as present. 

* Scientific OpenStack & National AI Platforms: The University of Cambridge and StackHPC showcased how Scientific OpenStack powers configurable AI and HPC—including Zenith, a £36M UK national AI-for-Science platform (576 AMD MI355X GPUs, 34.7 PFlop/s) powering an NHS AI gateway under open governance. Other sessions explored autonomous OpenStack/Ceph private clouds (Ajith Narayanan), Korea’s sovereign cloud ecosystem (Hocheol Shin and Ian Y. Choi), and isolated multi-cluster CAPI management with OpenStack Magnum.
* Native Multi-Tenancy for AI Security: OpenStack’s end-to-end native multi-tenancy stood out as a vital safeguard—directly answering SC26's isolation challenge by helping operators mitigate emerging AI-assisted security vulnerabilities across shared infrastructure.
* The Operational Reality of Digital Sovereignty: Across both events, leaders stressed that sovereign infrastructure is only as sovereign as the team running it. As VEXXHOST CEO Mohammed Naser noted in his keynote Everyone’s Building a Cloud Now (...Who’s Going to Run Them?): "This room bet against 'three clouds run everything.' That bet paid off... Now someone has to run all of it." Because "clouds outlive the people who build them," organizations without internal engineering staff risk ceding operational sovereignty back to external providers.

### Advancing Sovereign AI Education Together

SC26 and OpenInfra Day North America proved that the HPC and cloud communities are solving the exact same Digital Sovereignty and Sovereign AI challenges from opposite ends of the stack—and facing the exact same hurdles.

To help bridge these gaps, the OpenInfra Digital Sovereignty Working Group and the OpenInfra AI Working Group are partnering on a shared Sovereign AI on OpenInfra educational initiative. Uniting operators, researchers, and builders across both communities, the joint effort focuses on documenting composable reference architectures utilizing OpenInfra and other open source projects (spanning OpenStack, Kubernetes, Ceph, and others), identifying gaps that OpenInfra fills, and discussing which use cases are supported by them so teams can deploy and operate Sovereign AI infrastructure on their own terms.

Want to help shape open, Sovereign AI infrastructure? [Join the OpenInfra AI ML](https://lists.openinfra.org/mailman3/lists/ai-openstack-wg.lists.openinfra.org/) and support them alongside the Digital Sovereignty WG to get involved in the Sovereign AI OpenInfra educational initiative.