---
templateKey: sovereign-ai-page
seo:
  title: General-purpose OpenStack | Sovereign AI
  description: Share GPUs, storage and networks across teams, from the first data preparation job to production
    inference.
  image: /img/OpenInfra-icon-white.jpg
  twitterUsername: '@OpenInfraDev'
  url: https://openinfra.org/sovereign-ai/openstack/
title: General-purpose OpenStack
subTitle: Share GPUs, storage and networks across teams, from the first data preparation job to production
  inference.
aiOrder: 1
aiFigures:
  - 1
  - 2
---

<h2 id="overview">Architecture overview</h2>

[StackHPC](https://www.stackhpc.com) uses a single open source stack for the whole AI lifecycle, from preparing data through training and fine-tuning to serving models in production. The organisation operates the infrastructure. Research teams, data scientists, ML engineers and application developers share GPUs, CPUs, networks and storage through isolated projects with their own quotas.

Figure 1 follows the cloud from the people who use it down to the hardware it runs on. The controls on the right apply to every layer.

<figure id="figure-1">
  <a href="/img/sovereign-ai/figure-1.png" target="_blank" rel="noopener noreferrer" aria-label="Open figure 1 at full size in a new tab">
    <img src="/img/sovereign-ai/figure-1.png" alt="Users and operators access six AI workloads through self-service platforms, OpenStack services and a shared hardware pool. Sovereignty controls span every layer." width="1885" height="2048" loading="lazy" decoding="async" />
    <span class="ai-zoom">View full size</span>
  </a>
  <figcaption><strong>Figure 1.</strong> General-purpose OpenStack for AI</figcaption>
</figure>

<figure id="figure-2">
  <a href="/img/sovereign-ai/figure-2.png" target="_blank" rel="noopener noreferrer" aria-label="Open figure 2 at full size in a new tab">
    <img src="/img/sovereign-ai/figure-2.png" alt="Four tenant projects use separate resources for preparing data, training models, serving inference and running notebooks on shared OpenStack infrastructure." width="1400" height="1369" loading="lazy" decoding="async" />
    <span class="ai-zoom">View full size</span>
  </a>
  <figcaption><strong>Figure 2.</strong> Detailed architecture of a general-purpose OpenStack cloud for AI</figcaption>
</figure>

### Architecture at a glance

- **AI users and cloud operators.** Researchers, data scientists, ML engineers and application developers consume the cloud through the Horizon / Skyline dashboards, OpenStack APIs and CLI, Terraform / OpenTofu, or the Azimuth self-service portal, with single sign-on through Keystone (OIDC / SAML). Platform, security and compliance teams operate and audit it.
- **AI use cases.** Six families of workloads: data preparation, training & fine-tuning, inference & LLM serving, interactive data science, MLOps pipelines, and HPC / AI batch.
- **AI platforms and tooling.** Open-source platforms that users run inside their projects: Kubernetes with the NVIDIA GPU Operator (via Magnum / Cluster API), Slurm, JupyterHub and RStudio, vLLM, Kubeflow and MLflow.
- **OpenStack services.** Keystone and Barbican manage identity and secrets. Nova, Placement, Cyborg and Ironic provide compute and accelerators. Neutron, OVN and Octavia handle networking. Glance, Cinder, Manila and Swift provide images and storage. Magnum, Horizon and Skyline support orchestration and self-service, while Ceilometer and CloudKitty handle metering and rating.
- **Open-source foundation.** Linux with KVM / QEMU, Ceph (RBD block, RGW S3, CephFS), OVN / Open vSwitch, and Prometheus / Grafana / OpenSearch for observability.
- **Hardware.** GPU nodes (NVIDIA, AMD, Intel), CPU nodes and storage nodes, interconnected by 25–400G Ethernet and InfiniBand / RoCE, optionally with SmartNICs / DPUs. Operators can offer whole bare-metal servers through Ironic, PCI passthrough, NVIDIA vGPU / MIG slices, or SR-IOV.
- **Sovereignty and trust.** Data and models stay in your jurisdiction. Projects, quotas, role-based access, isolated networks and InfiniBand partitions separate tenants. Operators manage secrets, encryption at rest, metering, chargeback, observability and audit logs. Deployment as code makes the platform reproducible.

### Deploying and operating it: the StackHPC approach

One proven way to build and run this architecture is the open-source toolchain StackHPC uses across its research, HPC and AI clouds.

- **Everything as code.** A version-controlled repository describes the hosts, networks, OpenStack services, Ceph and monitoring configuration. Every change is reviewed, traceable and reproducible.
- **Kayobe** takes servers from bare metal to a ready OS: hardware inventory, provisioning, network and host configuration (including GPU, NUMA and high-performance network tuning).
- **Kolla-Ansible** deploys the OpenStack services as containers, with a highly available control plane (three controllers, MariaDB Galera, RabbitMQ, HAProxy).
- **StackHPC Release Train** provides tested, versioned packages and container images, mirrored into a local repository. Sites deploy and upgrade from a known-good baseline, and can do so using a limited internet bandwidth.
- **Day-2 operations** use the same pipeline: upgrades, scaling out with new GPU generations, adding storage, and integrating monitoring (Prometheus, Grafana, OpenSearch) from day one. The same configuration approach can be replicated across sites, giving consistent, auditable clouds.

### Self-service AI platforms with Azimuth

Azimuth is an open source self-service portal built on the OpenStack APIs. Users can deploy complete platforms without learning OpenStack first. Operators retain control through projects, quotas and isolation.

- **A catalogue of platforms out of the box**, including Linux workstations, RStudio, Slurm clusters, Kubernetes clusters (Cluster API, with GPU support), and Kubernetes-hosted applications such as JupyterHub, DaskHub, BinderHub, Kubeflow, LLM chat and inference (vLLM), and RAG applications.
- **Secure access by design.** Zenith exposes each platform's web interfaces without dedicated public IP addresses, behind authentication. Identity is federated through OIDC so users log in with their organisation's account.
- **An extensible catalogue.** Operators, customers and the community can add internal tools, community applications, Helm charts and images alongside the built-in platforms. Azimuth serves as the self-service entry point for all six use cases, from data preparation to training clusters, inference endpoints and MLOps.
- **Operational benefits.** Teams can reproduce, version and upgrade platforms. Operators can schedule and reclaim idle resources. Each platform runs inside the user's OpenStack project, so isolation, metering and audit controls still apply.

### Why this matters for sovereignty

- **Control.** Data, models, prompts and logs stay on infrastructure and in the jurisdiction the organisation chooses.
- **Openness.** Every layer is open source and upstream, with no vendor lock-in.
- **Trust.** Deployment as code, tested releases and audit logs make the platform reproducible and auditable.
- **Portability.** The same open APIs run on-premises, at the edge or with sovereign providers, so workloads can move freely.

StackHPC's tooling and Azimuth illustrate one implementation. Operators can deploy the same architecture with other tools.

### References

- [OpenStack for AI white paper](https://www.openstack.org/openstack-for-ai-white-paper)
- [Kayobe](https://docs.openstack.org/kayobe/latest/)
- [Kolla-Ansible](https://docs.openstack.org/kolla-ansible/latest/)
- [Azimuth](https://github.com/azimuth-cloud/)
- [StackHPC](https://www.stackhpc.com/)

<h2 id="use-cases">Key use cases</h2>

The following examples show who uses each workload, what stays under their control and where to find it in [Figure 2](#figure-2).

<h3 id="training">Training &amp; fine-tuning</h3>

**What it is.** Teams can build a model from scratch or, more commonly, adapt an existing open-weight model such as Llama, Mistral or Qwen to their own vocabulary, data and tasks.

**Who uses it.** AI research teams, ML engineers.

**Example scenarios.**

- A legal or administrative LLM fine-tuned on case law or public-sector texts.
- A medical imaging model trained on a hospital's own patient data.
- A multilingual model for under-served regional or national languages.
- A fraud-detection model trained on a bank's transaction history.

**Why sovereignty matters.** Both the training data and the resulting model weights stay under the organisation's control and jurisdiction.

**In the diagram.** Project B, Distributed training · Bare-metal GPU nodes · InfiniBand / RoCE · Shared scratch & checkpoints.

<h3 id="inference">Inference &amp; LLM serving</h3>

**What it is.** Teams make models available to applications and people through standard, OpenAI-compatible APIs. An internal chat assistant is one example.

**Who uses it.** Application developers, product teams, and ultimately every end user of those applications.

**Example scenarios.**

- A conversational assistant for civil servants or customer-support staff.
- Retrieval-augmented generation (RAG) over internal documentation, contracts or procedures.
- A coding assistant for in-house developers.
- Summarising and translating sensitive or classified documents.
- Agents automating business workflows.

**Why sovereignty matters.** Prompts, documents and answers never leave for a third-party API subject to a foreign jurisdiction.

**In the diagram.** Project C, LLM inference · vLLM model serving · GPU VMs + load balancer.

<h3 id="data-science">Interactive data science</h3>

**What it is.** A self-service, GPU-backed workspace gives users notebooks, RStudio or a desktop to explore data and prototype models.

**Who uses it.** Data scientists, researchers, analysts, students.

**Example scenarios.**

- A researcher analysing health data inside a trusted research environment.
- A team prototyping a model before scaling it up to full training.
- University machine-learning courses and practical sessions.
- Exploration of satellite or climate datasets.

**Why sovereignty matters.** Sensitive data is analysed where it lives, instead of being exported to a public-cloud notebook service.

**In the diagram.** Project D, Data science · JupyterHub / RStudio · Azimuth self-service portal.

<h3 id="mlops">MLOps pipelines</h3>

**What it is.** Taking models from prototype to production reliably and repeatably: experiment tracking, versioning, model registry, automated deployment and monitoring.

**Who uses it.** ML engineers, platform and DevOps teams.

**Example scenarios.**

- Monthly automated retraining of a demand-forecasting model.
- Validating and promoting a model before it goes to production.
- Tracing which data produced each model, and when, to support audits and EU AI Act compliance.
- Detecting drift once a model is in production.

**Why sovereignty matters.** The whole pipeline, and its audit trail, stays on the organisation's infrastructure and under its governance.

**In the diagram.** Kubeflow · MLflow · Kubernetes cluster · Datasets & models (S3 object storage).

<h3 id="batch">HPC / AI batch</h3>

**What it is.** Submitting large computations to a shared queue that runs them at scale, getting the most out of pooled infrastructure.

**Who uses it.** Researchers, national and university computing centres, engineering teams.

**Example scenarios.**

- Climate or weather simulation coupled with AI models.
- Genomics and drug discovery.
- Batch inference over millions of documents or images.
- AI-accelerated industrial simulation (e.g. CFD).

**Why sovereignty matters.** National or institutional compute capacity is pooled on an open stack, rather than rented outside the jurisdiction.

**In the diagram.** Kubernetes cluster · Slurm cluster · Bare-metal GPU nodes · Optional parallel file system.

<h3 id="data-preparation">Data preparation &amp; curation</h3>

**What it is.** Teams turn documents, databases, sensor feeds and images into labelled datasets for training or retrieval. The work includes ingestion, cleaning, deduplication, anonymisation, annotation, chunking and embedding. Every other use case depends on it.

**Who uses it.** Data engineers, data stewards and data-protection officers, annotators, and the business teams that own the data.

**Example scenarios.**

- Pseudonymising patient records before a medical AI project (GDPR).
- Digitising and OCR-ing public archives to build a fine-tuning corpus.
- Chunking and embedding internal documentation to feed a RAG assistant.
- Domain experts annotating satellite or industrial images.
- Generating synthetic data when the real data is too sensitive to use directly.

**Why sovereignty matters.** Teams can handle sensitive raw data locally without sending it to an external annotation or ETL service.

**In the diagram.** Data preparation card · Project A, Data preparation · CPU nodes / CPU hypervisors (data preparation) · Datasets & models (S3 object storage) · CephFS via Manila.

<h2 id="benefits">Benefits of OpenInfra</h2>

An organisation can inspect the source code, run its own services and work with upstream communities to change how the platform operates.

- **Auditability and transparency.** The organisation has full access to, and control over, every layer of the control plane. Deployment as code, tested releases, metering and audit logs turn sovereignty from an assertion into something that can be checked, and produce the evidence that regimes such as GDPR, DORA, NIS2 and the EU AI Act increasingly expect.
- **Vendor independence.** Operators can choose how to deploy and support the software and plan how they would change suppliers. Upstream APIs and a multi-vendor ecosystem keep credible alternatives available at each layer, and the ability to switch limits a supplier's leverage even if it is never exercised.
- **Standardisation.** Every layer is built on open-source technology: IaaS (OpenStack), storage and data management (Ceph), deployment and lifecycle management (Kayobe, Kolla-Ansible), container orchestration (Kubernetes, Cluster API) and identity (Keystone). The same open APIs run on premises, at the edge or with sovereign providers, so skills and workloads carry across.
- **Data sovereignty.** Knowledge bases, training data, model weights, embeddings and inference logs always remain in the organisation's custody and jurisdiction. Because open-weight models are fine-tuned and served on the organisation's own GPUs, the intelligence layer sits inside the same boundary as the data, and the resulting intellectual property stays local.
- **Open governance.** Technology direction follows open foundations (OpenInfra Foundation, CNCF, Linux Foundation) rather than the policies of individual vendors. Operators can participate in upstream decisions even if they change suppliers.
- **Security and compliance.** Sovereignty covers the rules that govern operations and resilience, not only where the data sits. Keystone provides federated identity and role-based access, Barbican manages secrets and encryption keys, and isolated project networks and InfiniBand partitions keep tenants apart. Metering, observability and audit logs record who did what, and when. All of these controls run on the organisation's own OpenStack AI cloud, alongside the workloads they protect, so security policy is set and enforced locally rather than inherited from a provider.
- **Operational sovereignty.** The organisation runs, supports and evolves the platform independently of any single vendor, backed by the open-source community. Operators set their own capacity limits and decide which models to serve.

Operators reported more than 55 million OpenStack cores in production in the [2025 OpenStack User Survey](https://openinfra.org/annual-report/2025). A single pool with project quotas can support all six use cases described above. Organisations that contribute upstream gain further understanding, early warning and influence over the platform's direction.
