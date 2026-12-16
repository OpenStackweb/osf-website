---
templateKey: sovereign-ai-page
seo:
  title: OpenStack with Kubernetes | Sovereign AI
  description: Run OpenStack services on Kubernetes and give teams their own GPU clusters for model serving
    and AI applications.
  image: /img/OpenInfra-icon-white.jpg
  twitterUsername: '@OpenInfraDev'
  url: https://openinfra.org/sovereign-ai/kubernetes/
title: OpenStack with Kubernetes
subTitle: Run OpenStack services on Kubernetes and give teams their own GPU clusters for model serving and
  AI applications.
aiOrder: 3
aiFigures:
  - 6
---

<h2 id="overview">Architecture overview</h2>

[dNation](https://dnation.cloud/) builds its AI platform in four layers. An open network supports bare-metal Kubernetes, OpenStack and a Kubernetes cluster for AI services.

This deployment uses two Kubernetes clusters. The infrastructure cluster runs directly on physical servers and hosts OpenStack services. OpenStack provisions tenant VMs, including GPU VMs, for a second Kubernetes cluster that runs the AI workloads.

<figure id="figure-6">
  <a href="/img/sovereign-ai/figure-6.png" target="_blank" rel="noopener noreferrer" aria-label="Open figure 6 at full size in a new tab">
    <img src="/img/sovereign-ai/figure-6.png" alt="An open network supports bare-metal Kubernetes, Yaook-managed OpenStack and a second Kubernetes cluster for AI services." width="1829" height="2048" loading="lazy" decoding="async" />
    <span class="ai-zoom">View full size</span>
  </a>
  <figcaption><strong>Figure 6.</strong> Kubernetes below and above OpenStack in a four-layer sovereign AI platform</figcaption>
</figure>

**Network.** The foundation is an open networking layer. Data-centre switches run SONiC, an open network operating system, so there is no lock-in to a proprietary switch OS. OPNsense provides routing, firewalling, and secure connectivity at the edge of the platform.

**Kubernetes bare-metal cluster.** The physical CPU and GPU nodes form a bare-metal Kubernetes cluster. Ceph runs on this layer and provides distributed block, object, and file storage for every layer above. Running the infrastructure services as containers on Kubernetes means the cloud's own control plane gets Kubernetes' self-healing, rolling updates, and declarative management.

**OpenStack on top of Kubernetes (Yaook).** OpenStack is deployed and managed on the bare-metal cluster by Yaook, the open-source set of Kubernetes operators maintained within the [ALASCA](https://alasca.cloud) community. The bare-metal cluster underneath follows [Sovereign Cloud Stack (SCS)](https://sovereigncloudstack.org/) standards. The operators handle the whole lifecycle of the OpenStack services, including deployment, configuration, upgrades, and recovery. OpenStack then exposes the hardware as multi-tenant IaaS: standard virtual machines for general workloads, and GPU virtual machines that get dedicated GPUs through PCIe passthrough with near-native performance. GPU passthrough to Kubernetes is the core of the solution: dNation has tested it in practice, and it works reliably, giving AI workloads close to bare-metal GPU performance while keeping OpenStack's isolation and quotas.

**AI platform running on Kubernetes.** A dedicated Kubernetes AI cluster runs on top of these VMs, and the NVIDIA GPU Operator automatically installs drivers on the GPU VMs and makes their GPUs available to Kubernetes. The cluster hosts the AI services:

- vLLM for high-throughput model serving
- Open-weight models such as Gemma and Qwen
- LiteLLM, a unified OpenAI-compatible API gateway that existing applications can switch to without code changes
- Open WebUI, a ChatGPT-like chat interface for end users
- Agentic AI workloads, such as Hermes Agent

Access to the whole platform goes through Keycloak, which provides single sign-on and connects to existing corporate identity providers such as Microsoft Entra ID. Users log in with their usual organisational accounts.

This layering separates responsibilities cleanly. The bare-metal layer owns the hardware, storage and cloud control plane. OpenStack provides isolation, quotas and a standard IaaS API. The AI cluster can be created, scaled or rebuilt on its own without touching the underlying infrastructure. Every layer is open source and can be deployed on premises, so data, models, prompts and logs stay fully under the organisation's control.

<h2 id="use-cases">Key use cases</h2>

**Private AI assistant for employees.** Open WebUI gives employees a familiar chat interface, similar to ChatGPT or other commercial AI assistants, for writing, summarising, translating and analysing documents. Users log in with their existing corporate accounts through Keycloak. Prompts, uploaded files and conversation history never leave the organisation's infrastructure.

**AI services for internal applications.** LiteLLM exposes all models through a single OpenAI-compatible API. Development teams can add AI features to their applications using standard SDKs and tools, and existing integrations built for public AI services can be moved to the private platform by changing only the endpoint. Operators can issue API keys per team or application and set usage limits.

**Self-hosted model serving.** vLLM serves open-weight models such as Gemma and Qwen efficiently on the platform's own GPUs. The organisation decides which models to run and when to upgrade them, and can run several models side by side for different tasks. Changing a model does not require changes in the applications that use it.

**Agentic AI and process automation.** AI agents such as Hermes Agent can carry out multi-step tasks: gathering information, calling internal tools and systems, and preparing results for review. Because the agents and the models they use run inside the platform, they can safely work with internal data and systems.

**Regulated and sensitive environments.** The platform runs fully on-premises, so it fits organisations that must keep data in a specific location or under specific control. Examples include the public sector, healthcare, finance and critical infrastructure.

<h2 id="benefits">Benefits of OpenInfra</h2>

**No vendor lock-in.** Every layer of the platform is open source, from the network to the AI services at the top. The organisation is not tied to a single hardware vendor, cloud provider or model provider, and any component can be replaced when better options appear.

**Data sovereignty.** Data, models, prompts and logs stay on the organisation's own infrastructure and in its chosen jurisdiction. This makes it easier to meet regulatory requirements such as GDPR and to keep full control over sensitive information.

**Open standards and portability.** The platform is built on widely adopted interfaces: the Kubernetes and OpenStack APIs, Sovereign Cloud Stack standards and the OpenAI-compatible API for AI services. Workloads and applications can move between this platform and other compatible environments without major changes.

**Resilience by design.** Replicated Ceph storage and redundant network links remove single points of failure for critical data and services, and Kubernetes restarts failed components automatically at both the infrastructure and the AI layer.

**Strong communities.** The platform builds on mature projects with active communities behind them, including the OpenInfra Foundation, the Cloud Native Computing Foundation, [ALASCA](https://alasca.cloud/) and the [Sovereign Cloud Stack](https://sovereigncloudstack.org/en/) project. This supports long-term development, security updates, and a large pool of available expertise.
