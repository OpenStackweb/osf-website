---
templateKey: sovereign-ai-page
seo:
  title: Kata Containers | Sovereign AI
  description: Run agent tools, notebooks and code in isolated virtual machines while keeping model inference
    on a separate GPU service.
  image: /img/OpenInfra-icon-white.jpg
  twitterUsername: '@OpenInfraDev'
  url: https://openinfra.org/sovereign-ai/kata-containers/
title: Kata Containers
subTitle: Run agent tools, notebooks and code in isolated virtual machines while keeping model inference
  on a separate GPU service.
aiOrder: 6
aiFigures:
  - 12
---

<h2 id="overview">Architecture overview</h2>

A coding assistant needs somewhere to test a patch before a maintainer reviews it. In the [OpenStack with Kubernetes](/sovereign-ai/kubernetes/) deployment, a CPU worker runs the build and tests in a Kata pod while the model stays on the GPU inference service. Each Kata pod has a lightweight virtual machine (VM) with its own Linux kernel. Those workers can also run untrusted tools, notebooks and Kubernetes Jobs on infrastructure the organisation controls.

**Worker placement.** OpenStack provisions the Kubernetes workers and connects them to the tenant’s Neutron network. A worker can be an Ironic bare-metal server or a Nova VM with nested KVM enabled. It starts each sandbox VM locally, using CPU and memory already allocated to the tenant.

<figure id="figure-12">
  <a href="/img/sovereign-ai/figure-12.png" target="_blank" rel="noopener noreferrer" aria-label="Open figure 12 at full size in a new tab">
    <img src="/img/sovereign-ai/figure-12.png" alt="Kata pods run one guest VM per sandbox. Agent Substrate workers start a separate microVM for each active actor on OpenStack capacity." width="2048" height="1229" loading="lazy" decoding="async" />
    <span class="ai-zoom">View full size</span>
  </a>
  <figcaption><strong>Figure 12.</strong> The standard sandboxing paths use one VM per Kata pod or one microVM per active Agent Substrate actor.</figcaption>
</figure>

**Kata pod lifecycle.** Set the pod’s `spec.runtimeClassName` to the name of the installed Kata RuntimeClass. On the worker, the kubelet asks containerd to create the sandbox. The Kata shim boots the VM and `kata-agent` starts the containers inside it. Containers in the same pod share a guest kernel, so use separate pods for workloads that need separate VMs.

**Agent Sandbox.** The controller manages one Kubernetes pod per Sandbox. A client can create the Sandbox directly or submit a `SandboxClaim` that names a `SandboxTemplate`. Select the Kata RuntimeClass in the pod template. For interactive notebooks, a `SandboxWarmPool` can keep a sandbox ready so the next user can claim it without waiting for a VM to boot.

**Agent Substrate.** An actor is an instance of an agent or tool created from an `ActorTemplate`. When the actor needs to run, Substrate assigns it to a worker pod in a `WorkerPool`. With the `microvm` sandbox class, the worker starts Cloud Hypervisor directly. Inside the VM, `kata-agent` starts the actor’s containers. If the actor is waiting for input, Substrate can save its memory and files to object storage and free the worker. The actor can resume later using a compatible worker.

**Tenant isolation.** With standard Kata, tenants trust the worker OS, the hypervisor and the cluster administrators. In this design, tenants that need isolation from one another get separate OpenStack projects and Kubernetes clusters. Use dedicated Ironic workers when a tenant needs the hardware to itself.

**Confidential Containers (CoCo).** To protect data in use from the host operator, select a CoCo RuntimeClass that launches a confidential VM on Intel TDX or AMD SEV-SNP. Inside the guest, policy controls which images can run and whether an administrator can open a shell. Trustee releases a key only if fresh attestation evidence matches the guest measurements and policy digest the data owner approved. Kubernetes stays outside the pod’s trust boundary. The [cloud-grade confidential AI guide](/sovereign-ai/confidential-ai/) places the control plane inside an attested environment.

**Network and data access.** Limit egress to approved model, tool and storage endpoints. Keep administrative credentials outside the guest. Before sending plaintext, check that the data owner has approved the receiving endpoint. Verify the endpoint’s attestation if the owner requires it. Apply tenant encryption, access and retention rules to volumes, logs and snapshots. Memory snapshots can hold prompts and live credentials.

<h2 id="use-cases">Key use cases</h2>

**Testing a generated patch.** A coding assistant builds and tests a change in a disposable checkout. It returns the patch and test results for review, then the platform deletes the sandbox. Permission to merge the change stays with the review system.

**Ingesting private documents for retrieval.** A records team sends encrypted case files to a provider. Inside the CoCo pod, the approved parser decrypts each file and extracts the text. It encrypts the output for the tenant’s indexer before writing it to staging. The indexer validates the text before using it.

**Resuming an investigation.** An analyst may pause an investigation while a colleague reviews the results. With a standard Substrate actor, the analyst can resume the session from a memory snapshot. An Agent Sandbox notebook can reopen files saved on a Cinder volume. To recover a CoCo workload, start a fresh guest and attest it before reopening the application’s encrypted state.

<h2 id="benefits">Benefits of OpenInfra</h2>

**Control over where data goes.** The organisation chooses the jurisdiction for model serving, the registry, workspaces and snapshots. Private endpoints and egress policy keep prompts, source code and results within approved destinations.

**Independent scaling.** If tool calls start to queue up, the platform team can add CPU workers within its OpenStack project quota. The team can size the GPU service separately for inference traffic.

**Auditable runtime changes.** OpenStack and Kata Containers are open-source OpenInfra projects. Operators can pin the OCI workload image, guest kernel, guest image and hypervisor, and test them together on a representative worker using the [OpenStack with Zuul workflow](/sovereign-ai/zuul/). Record those versions with the sandbox or actor ID so an operator can look up exactly what ran.

<h2 id="references">References</h2>

- [Kata Containers architecture](https://github.com/kata-containers/kata-containers/blob/main/docs/design/architecture/README.md)
- [agent-sandbox](https://github.com/kubernetes-sigs/agent-sandbox)
- [agent-substrate](https://ate.dev/docs/concepts/architecture/)
- [Nova nested KVM](https://docs.openstack.org/nova/latest/admin/configuration/hypervisor-kvm.html#nested-guest-support)

### Confidential Containers

- [Pod trust model](https://confidentialcontainers.org/docs/architecture/design-overview/)
- [Guest and key-release policies](https://confidentialcontainers.org/docs/getting-started/securing-workloads/)
