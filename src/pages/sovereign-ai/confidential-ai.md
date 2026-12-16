---
templateKey: sovereign-ai-page
seo:
  title: Cloud-grade confidential AI | Sovereign AI
  description: Verify the environment running a workload before you release sensitive data, model weights
    or keys.
  image: /img/OpenInfra-icon-white.jpg
  twitterUsername: '@OpenInfraDev'
  url: https://openinfra.org/sovereign-ai/confidential-ai/
title: Cloud-grade confidential AI
subTitle: Verify the environment running a workload before you release sensitive data, model weights or
  keys.
aiOrder: 4
aiTopics:
  - anchor: execution
    title: Sovereignty during execution
  - anchor: trust-domains
    title: Trust domains
  - anchor: verification
    title: Execution and verification
  - anchor: resilience
    title: Resilience
aiFigures:
  - 7
  - 8
  - 9
---

<h2 id="overview">Architecture overview</h2>

This reference architecture provides a foundation for Verifiable Sovereign AI with Confidential Computing at its core. It supports on-premises, private-cloud, public-cloud, hybrid and multi-cloud infrastructure, including bare-metal and confidential virtual machine deployments. It also supports air-gapped deployments with local verification capabilities. It uses OpenStack as the primary infrastructure provisioning and management framework. Kubernetes and its control plane operate within the attested environment, which can also include compatible nodes provisioned outside OpenStack, subject to the same attestation and admission requirements.

<figure id="figure-7">
  <a href="/img/sovereign-ai/figure-7.png" target="_blank" rel="noopener noreferrer" aria-label="Open figure 7 at full size in a new tab">
    <img src="/img/sovereign-ai/figure-7.png" alt="An attested trust domain spans hardware, Kubernetes, confidential platform services and applications, with independent verification by resource owners." width="2048" height="1826" loading="lazy" decoding="async" />
    <span class="ai-zoom">View full size</span>
  </a>
  <figcaption><strong>Figure 7.</strong> The reference architecture combines OpenStack infrastructure provisioning, Kubernetes orchestration, and Confidential Computing platform services. Compatible CPU-only TEE nodes and CPU TEE + confidential GPU nodes can form a single trust domain across OpenStack-managed and non-OpenStack infrastructure, supporting multiple application deployments. Hardware-backed attestation and policy-based admission establish trust among participating nodes, while independent verification extends to the Kubernetes control plane, platform services, deployed applications, and endpoints.</figcaption>
</figure>

Confidential Computing (CC) hardware, including CPU Trusted Execution Environments (TEEs) and confidential GPUs, provides hardware-backed security primitives for protecting workloads during execution and attesting the execution environment itself. Building production-grade Confidential AI environments on top of these primitives requires multiple layers of software integration and operational capabilities. Independently verifiable, cloud-grade Confidential AI introduces further requirements. Attested nodes must form a trust domain. Applications must produce independently verifiable deployment evidence. Access to sensitive data and models must be enforced based on verification results, not operator privileges. The confidential environment must support scaling, recovery, and updates without rebuilding trust from scratch.

Today, many of the software capabilities required for confidential execution are available as separate components that organizations integrate per workload. This reference architecture defines the operational layer between hardware primitives and cloud-grade Confidential AI: a reusable, full-stack foundation where attestation, secrets management, networking, verification, and policy enforcement are established as properties of the environment rather than assembled separately for each deployment. This supports diverse deployment scenarios from single-tenant sovereign AI to multi-party data collaboration and complex agentic AI workflows without a separate trust stack for each.

This operational layer is already implemented by [Super Protocol](https://superprotocol.com) as an integrated, deployable full stack and is used in real-world Confidential AI deployments. Built on open-source technologies, the platform has open-sourced parts of its software, including independent verification tools. Additional source code is available for customer security audits upon request, with the long-term goal of making its own software fully open source.

Two terms describe distinct but complementary aspects of a confidential computing environment:

- **Full stack.** Integrated software layers and platform services form a reusable confidential execution environment.
- **Cloud-grade.** Operators can scale, recover and update the environment while preserving trust and verifiability. Infrastructure and applications have independent lifecycles.

<h2 id="execution">Digital Sovereignty During Execution</h2>

Data residency and infrastructure ownership alone do not guarantee confidentiality during execution. CC environments can provide hardware-backed protection of sensitive data and AI assets during processing, including on third-party infrastructure.

Building on this foundation, the architecture enables owners of sensitive data, AI models, applications and other protected resources to retain control over access and authorized use through independent verification and automated enforcement of owner-defined policies. This aligns with Zero Trust principles by replacing implicit trust with verification-based authorization.

Hardware-backed isolation and these access controls help protect resources from unauthorized access by infrastructure operators, AI service providers, privileged administrators, and other workloads inside or outside the trusted environment. Infrastructure and workload management is separated from access to protected resources: orchestration, scheduling and lifecycle operations neither require nor inherently grant such access.

These capabilities enable sovereignty without isolation: collaboration across infrastructure providers, organizations and jurisdictions while retaining independently verifiable control over protected assets during execution.

<h2 id="trust-domains">Trust Domains and Cloud-Grade Operations</h2>

Compatible TEE-enabled nodes, including Confidential Virtual Machines (CVMs) based on different CPU TEE technologies, such as Intel TDX and AMD SEV-SNP, with or without confidential GPUs, can form a single multi-node trust domain across physical locations and infrastructure providers. Participating nodes establish mutual trust through hardware-backed attestation and satisfy admission policies before joining, without assuming identical security guarantees across CPU and GPU TEEs. Admission policies account for the trust anchors and security properties of each TEE technology and attestation source.

Multiple independent trust domains can also communicate through independently verified endpoints and policy-controlled connections, while remaining separate confidential environments.

OpenStack manages infrastructure provisioning, while attestation and trust decisions remain independent of OpenStack instance state. Resources provisioned outside OpenStack can join the same trust domain without rebuilding the environment. Location, jurisdiction and authorized-use policies continue to govern where workloads and data may run.

Kubernetes and its control plane operate within the attested environment, bringing workload orchestration under hardware-backed protection. This makes the control plane part of the independently verifiable environment, rather than an external management component.

Once established, the confidential environment allows infrastructure capacity and applications to evolve independently: additional TEE-enabled nodes can join, while applications can be deployed or updated within the existing trust domain.

<figure id="figure-8">
  <a href="/img/sovereign-ai/figure-8.png" target="_blank" rel="noopener noreferrer" aria-label="Open figure 8 at full size in a new tab">
    <img src="/img/sovereign-ai/figure-8.png" alt="Nodes are provisioned and attested before joining. Deployments are verified and policies enforced as the cloud scales or recovers." width="2048" height="916" loading="lazy" decoding="async" />
    <span class="ai-zoom">View full size</span>
  </a>
  <figcaption><strong>Figure 8.</strong> The operational lifecycle for verifiable sovereign AI. Infrastructure and applications can evolve independently while the platform continues to verify execution and enforce policy.</figcaption>
</figure>

<h2 id="verification">Full-Stack Confidential Execution and Verification</h2>

Within each confidential environment, platform management services and Kubernetes provide environment management and workload orchestration, respectively. Other platform services can include S3-compatible object storage, container registries, private networking, DNS, gateways, and authentication. Existing applications can be deployed without code rewrites for CC, using standard Kubernetes workflows.

Protected resources can remain at their original sources. Applications can integrate with external S3-compatible storage and other data services, while compatible storage services may also operate within the environment. External services do not automatically inherit TEE protections. Sensitive data stored outside attested environments requires appropriate encryption, integrity protection, and key management controls. Data at rest within the confidential environment requires storage encryption with keys protected from infrastructure operators.

The chain of trust is anchored in hardware-backed attestation of CPU TEEs and, where applicable, GPU TEEs, linking application deployment and endpoint identity to verified execution environments. Communication between verified endpoints is authenticated and encrypted.

Each application deployment generates independently verifiable Deployment Evidence of its software and configuration. Resource owners and authorized parties can verify what is running using trusted reference measurements and an independently established trust anchor, without relying on the environment's internal trust services. Verification confirms deployment properties, not the absence of vulnerabilities or correctness of application behavior.

Application deployment and resource authorization are separate processes: resource owners determine which applications or models they trust. An independent verifier evaluates Deployment Evidence against resource-owner policies and enables policy-based access control, allowing access to protected resources only when verification requirements are satisfied. Access can subsequently be revoked if authorization is withdrawn or re-verification no longer satisfies the applicable requirements, with revocation taking effect according to the relevant enforcement mechanism.

Once deployed, the confidential environment can operate independently of the platform provider, provided the necessary software, trust material, and operational dependencies remain under the deploying organization's control.

<figure id="figure-9">
  <a href="/img/sovereign-ai/figure-9.png" target="_blank" rel="noopener noreferrer" aria-label="Open figure 9 at full size in a new tab">
    <img src="/img/sovereign-ai/figure-9.png" alt="In the pull path a verified workload requests access to resources. In the push path the client verifies the destination before sending data." width="2048" height="1746" loading="lazy" decoding="async" />
    <span class="ai-zoom">View full size</span>
  </a>
  <figcaption><strong>Figure 9.</strong> Independently Verifiable Data Flow and Policy-Controlled Access. Deployment Evidence is automatically generated and made available for independent verification of the execution environment, deployed software, and configuration against trusted references and owner-defined policies. Authorization is bound to the verified deployment and its communication channel. In pull scenarios, workloads access protected resources through policy enforcement and return processing results to the requesting application. In push scenarios, clients verify the receiving endpoint before sending sensitive data. Verification and access control remain independent of infrastructure operations.</figcaption>
</figure>

<h2 id="resilience">Resilience and Continuous Verifiability</h2>

The architecture supports dynamic scaling, infrastructure and workload updates, trust-aware self-healing (where sufficient attested capacity is available), workload recovery, and node replacement, while maintaining continuous verifiability.

New or modified infrastructure and workloads undergo appropriate attestation and verification, with revalidation or revocation when security requirements change. Operations that cannot preserve protected guest state, including certain snapshot, migration, and restart procedures, are restricted for the affected CVMs. Recovery and capacity changes can instead rely on attested node replacement and workload recovery procedures.

<h2 id="use-cases">Key use cases</h2>

### Verifiable Sovereign AI on Third-Party Infrastructure

**Business value.** Enable cloud and GPU providers and MSPs to turn existing TEE-capable AI infrastructure into verifiable Sovereign AI cloud services, unlocking new opportunities with independently verifiable protection of customer data, models, and workloads.

Providers can deliver full-stack Sovereign AI cloud services without developing their own CC stack or requiring in-house CC expertise for operations and support.

The flexibility of this architecture also enables providers to address a fragmented infrastructure landscape and diverse customer requirements, offering Sovereign AI services across dedicated, hybrid, multi-cloud and air-gapped environments, including integration with customer-owned infrastructure and resources from other providers.

### Verifiable Confidential AI Training and Fine-Tuning

**Business value.** Enable organizations to train and fine-tune proprietary and open-weight AI models on sensitive data using confidential GPU infrastructure, while providing independently verifiable protection for training data, model intellectual property, and resulting weights.

Training and fine-tuning on cloud or on-premises GPU infrastructure can expose sensitive datasets, models, and training results to infrastructure operators and privileged administrators.

Within verified training and fine-tuning environments, data owners and model providers independently control access to their assets under owner-defined policies. This enables the use of datasets and models that might otherwise be unavailable due to confidentiality and intellectual property constraints.

### Secure Enterprise AI Adoption and Legacy Integration

**Business value.** Add Confidential AI capabilities to existing enterprise and legacy systems without replacing them or exposing sensitive data to external AI service operators.

This architecture enables Confidential AI services to connect to existing systems through standard APIs and integration interfaces. Deployment Evidence allows enterprises to independently verify AI endpoints before granting access to sensitive data and models. OpenAI-compatible APIs support proprietary and open-weight models, enabling organizations to introduce AI incrementally and change models without disrupting existing IT systems. Applications include confidential enterprise search and RAG over sensitive documents, indexes, and embeddings.

### Confidential Inference as a Service for Infrastructure Providers

**Business value.** Enable cloud and GPU providers and MSPs to offer independently verifiable confidential model-serving capabilities, extending their inference services to sensitive enterprise AI workloads.

AI inference services must accommodate different models, customer requirements, and changing GPU capacity while protecting sensitive data and proprietary models from infrastructure operators.

This architecture enables providers to offer confidential inference for proprietary, open-weight, and customer-provided AI models through OpenAI-compatible APIs. Routing and control-plane services can operate in one confidential environment and GPU inference workloads in another, connected through independently verified endpoints and policy-controlled connections.

Customers can independently verify inference deployments before sharing sensitive data. Providers can add models, connect GPU endpoints, and scale capacity without redeploying existing routing services, allowing them to expand their inference offerings and respond more efficiently to changing customer demand.

### End-to-End Confidential AI Workflows

**Business value.** Enable organizations to automate complex, sensitive business processes across multiple AI applications and services, reducing manual effort and operational costs while retaining control over protected data.

CC can protect individual processing stages, but multi-stage AI workflows also require verifiable trust between interconnected services.

This architecture enables workflows across independently verifiable confidential environments. Before sensitive data is exchanged, receiving deployments and endpoints are verified against applicable policies, with access to protected resources controlled by their owners.

Organizations can combine document processing, real-time data processing, analytics, inference, and AI agents for healthcare operations, legal due diligence, and other sensitive multi-stage business processes.

### Cross-Organizational Data and AI Collaboration

**Business value.** Enable organizations to jointly process sensitive data through applications and AI workflows tailored to their needs, while retaining independent control over protected resources.

Cross-organizational collaboration often relies on trusted intermediaries, restrictive data-sharing arrangements, or dedicated secure processing environments.

This architecture enables jointly authorized applications, analytics, and AI agents, including those operated by different organizations, to operate within independently verifiable confidential environments, without being limited to predefined analytical operations. Each resource owner controls access to its data and models based on deployment verification.

Examples include collaboration among government agencies, healthcare and pharmaceutical research, financial risk analysis, cross-industry collaboration, and consumer insights. Participants can use existing data sources and computing resources across providers without consolidating datasets in a shared repository.

### Verifiable AI Agents and Policy-Controlled Automation

**Business value.** Enable organizations to automate sensitive operations with AI agents while retaining independently verifiable control over their execution, access to protected resources, and external actions.

Protecting an AI agent's execution environment alone does not control which data, secrets, systems, or tools it can access, or what actions it can perform. As agents dynamically interact with these resources, policy enforcement must extend beyond deployment-time verification to individual access points.

This architecture enables independently verifiable AI agents with execution-bound identities and protected credentials, while owner-defined policies govern access to data, APIs, and tools, including MCP-connected services. External actions can be restricted through separate policy-enforcement points. Resource owners verify agent deployments before granting access and can revoke authorization independently of the agent operator.

<h2 id="benefits">Benefits of OpenInfra</h2>

OpenStack helps operators provision, verify and maintain the confidential environment in several ways.

- **Confidential computing as a scheduling property.** In compatible configurations, upstream Nova and Placement express memory-encrypted guests (e.g. Intel TDX, AMD SEV-SNP) through flavors, image properties and host traits, and schedule GPU capacity through native PCI tracking. GPU Confidential Computing readiness is verified separately through attestation by Super Protocol inside the guest. To support independently verifiable measured guests, Super extends Nova through its native compute driver interface and uses custom Placement traits. Confidential capacity is placed by the same scheduler and Placement inventory as ordinary capacity.
- **Sovereign infrastructure provisioning.** The control plane that provisions and manages the TEEs is open source and self-hosted, so the provisioning path can be audited and operated without depending on a hyperscaler's proprietary stack.
- **Reproducible, measurable provisioning.** An approved, signed image and a flavor determine which measured guest boots. The attestation evidence chain starts from a versioned, signed artifact that can be independently verified against trusted reference measurements.
- **Trust distribution, identities and networking.** Barbican delivers project-scoped configuration, grants, and public CA chains to clusters while private keys remain inside the guest. Keystone provides least-privilege service identities instead of shared administrator credentials. Neutron/OVN provides isolated project networks spanning multiple compute hosts.
- **Ongoing verification.** Scaling and node replacement, including node-image updates performed through attested replacement rather than in-place modification, run through the same APIs, so attestation revalidation becomes part of routine lifecycle operations rather than a parallel process.
- **Native integration without forking core OpenStack services.** Integration uses OpenStack's extension mechanisms (compute drivers, client plugins and Placement traits), alongside dashboard customization and adaptations to standard deployment tooling. Сonfidential nodes remain ordinary OpenStack instances, flavors and networks managed by unmodified upstream control-plane services. Super’s implementation uses a customized web console based on a fork of Skyline.
- **Heterogeneous hardware under one control plane.** One deployment can manage Intel TDX hosts, AMD SEV-SNP hosts and GPU servers, routing workloads to the appropriate TEE through host aggregates and traits.
- **Open governance.** OpenInfra stewardship and a multi-vendor ecosystem reduce dependence on proprietary infrastructure management stacks.
