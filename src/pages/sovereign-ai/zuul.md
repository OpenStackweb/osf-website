---
templateKey: sovereign-ai-page
seo:
  title: OpenStack with Zuul | Sovereign AI
  description: Test driver, image and infrastructure changes on disposable OpenStack nodes before they reach
    production.
  image: /img/OpenInfra-icon-white.jpg
  twitterUsername: '@OpenInfraDev'
  url: https://openinfra.org/sovereign-ai/zuul/
title: OpenStack with Zuul
subTitle: Test driver, image and infrastructure changes on disposable OpenStack nodes before they reach
  production.
aiOrder: 5
aiFigures:
  - 10
  - 11
---

<h2 id="overview">Architecture overview</h2>

Who decides which changes reach a sovereign AI cloud? GPU drivers, accelerator operators, model-serving stacks and the OpenStack services underneath all evolve quickly, and operators often carry their own patches and backports. Every one of those changes can affect data isolation, availability and compliance.

This reference architecture combines OpenStack and Zuul, the project-gating system that the OpenStack community itself uses, so that changes pass through a tested, reviewed and auditable path before they reach production.

<figure id="figure-10">
  <a href="/img/sovereign-ai/figure-10.png" target="_blank" rel="noopener noreferrer" aria-label="Open figure 10 at full size in a new tab">
    <img src="/img/sovereign-ai/figure-10.png" alt="Developers submit changes to Zuul for testing and review on OpenStack before approved artifacts enter production." width="1852" height="2048" loading="lazy" decoding="async" />
    <span class="ai-zoom">View full size</span>
  </a>
  <figcaption><strong>Figure 10.</strong> OpenStack and Zuul for sovereign AI</figcaption>
</figure>

- **Gated changes.** Infrastructure code, images, deployment configuration, the GPU/accelerator stack and AI-serving components are all managed as code in protected repositories (Gerrit, GitHub or GitLab).
- **Zuul project gating.** The check pipeline tests each proposed change in parallel. After review, the gate pipeline queues approved changes and tests them speculatively, as they will look once merged together, including across dependent projects. Branch protection policy lets changes merge only through the Zuul gate, and bypass permissions are restricted. A periodic pipeline re-validates upstream compatibility on a schedule.
- **OpenStack as the test-node provider.** zuul-launcher (Nodepool in existing deployments) creates single-use VMs or bare-metal build nodes through Keystone, Nova, Neutron, Glance and Cinder in a dedicated CI project. CPU nodes run DevStack, Tempest, Rally and OpenStack-Helm jobs, and GPU flavors or Ironic bare metal run accelerator and serving tests. Nodes are deleted after each build. Job secrets use Zuul's encrypted per-project secrets.
- **Promotion via GitOps.** Artifacts are built and tested in gate. The promote pipeline then promotes that same artifact, with its digest unchanged, to an internal registry instead of rebuilding it. A GitOps controller (Argo CD, Flux) pulls the pinned digest and rolls it out to the target AI cloud described in the [general-purpose OpenStack guide](/sovereign-ai/openstack/).
- **The Zuul control plane** (scheduler, web, executor, merger, launcher, ZooKeeper, a SQL database and a log server) can run on Kubernetes or VMs, and may share a cluster with the OpenStack control plane.

<figure id="figure-11">
  <a href="/img/sovereign-ai/figure-11.png" target="_blank" rel="noopener noreferrer" aria-label="Open figure 11 at full size in a new tab">
    <img src="/img/sovereign-ai/figure-11.png" alt="A change passes through a merge queue, checks and deployment gates. Zuul provisions test nodes on OpenStack and promotes approved artifacts." width="2048" height="1868" loading="lazy" decoding="async" />
    <span class="ai-zoom">View full size</span>
  </a>
  <figcaption><strong>Figure 11.</strong> Detailed architecture of OpenStack and Zuul for sovereign AI</figcaption>
</figure>

<h2 id="use-cases">Key use cases</h2>

**Sovereignty over custom OpenStack distributions.** Teams managing localized patches, custom backports, or security-hardened releases evaluate every modification using adapted upstream test suites. This proactively prevents fork divergence and maintains alignment with the core project codebase.

**Secure evolution of accelerator stacks.** Updates to host drivers, virtualized or passthrough GPU configurations, containerized GPU orchestrators, and model inference services run through automated checks on physical GPU hardware prior to production deployment.

**Auditable governance for compliance regimes**. Immutable logs covering change proposals, peer approvals, verification runs, and exact image digests deliver full traceability. These audit trails fulfill requirements for governmental and strictly regulated environments.

**Isolated testing in restricted environments**. Build pipelines operate entirely within local infrastructure boundaries. To ensure operational independence, source code repositories remain self-hosted, outbound network connectivity is tightly constrained, and external dependencies are pulled strictly via internal mirrors.

<h2 id="benefits">Benefits of OpenInfra</h2>

**Self-hosted execution.** Code, secrets, build logs and test data stay in destinations the operator controls, with no third-party SaaS runners.

**Upstream-native testing.** Zuul jobs and roles from OpenDev (Tox, DevStack, Tempest, Rally, OpenStack-Helm) can be adapted instead of being rewritten for another CI tool, which keeps operators aligned with upstream and reduces lock-in.

**Enforced integrity.** Required checks, mandatory review and gate-only merge policy make "tested before merged" part of the system rather than a rule people have to remember.

**One infrastructure, two roles.** The same OpenStack APIs that serve AI tenants also provide CI capacity. Teams use one skill set and one capacity pool.

**Supply-chain controls.** Read-only upstream mirrors, an internal registry and digest-preserving promotion give a clear chain of custody from source to running workload. SBOM generation, artifact signing and provenance attestations are not part of the baseline, but are recommended extensions that can be added as further jobs in the promote pipeline.
