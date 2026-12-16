---
templateKey: sovereign-ai-page
seo:
  title: Bare-metal GPUs with Ironic | Sovereign AI
  description: Give a project an entire GPU server for distributed training or HPC through the same OpenStack
    APIs it uses for VMs.
  image: /img/OpenInfra-icon-white.jpg
  twitterUsername: '@OpenInfraDev'
  url: https://openinfra.org/sovereign-ai/ironic/
title: Bare-metal GPUs with Ironic
subTitle: Give a project an entire GPU server for distributed training or HPC through the same OpenStack
  APIs it uses for VMs.
aiOrder: 2
aiTopics:
  - anchor: gateway
    title: Gateway for bare metal
aiFigures:
  - 3
  - 4
  - 5
---

<h2 id="overview">Architecture overview</h2>

OpenStack Ironic provisions a physical server with all its GPUs, CPUs, local NVMe and network ports for a single tenant. A team requests the server through the same APIs, projects and quotas it uses for virtual machines. This suits large training runs, HPC batch jobs and multi-GPU inference that need direct access to accelerators and the network fabric.

<figure id="figure-3">
  <a href="/img/sovereign-ai/figure-3.png" target="_blank" rel="noopener noreferrer" aria-label="Open figure 3 at full size in a new tab">
    <img src="/img/sovereign-ai/figure-3.png" alt="Three projects provision dedicated GPU nodes through an OpenStack control plane connected to storage, tenant networks and a high-speed compute fabric." width="1400" height="1213" loading="lazy" decoding="async" />
    <span class="ai-zoom">View full size</span>
  </a>
  <figcaption><strong>Figure 3.</strong> OpenStack with Ironic, bare-metal GPU architecture</figcaption>
</figure>

**Hardware.** The building block is a dense GPU server with high-speed GPU interconnects, CPUs, local NVMe storage and multiple network ports. Each server has a baseboard management controller (BMC) on a separate out-of-band management network. Ethernet carries tenant, storage and provisioning traffic. A dedicated InfiniBand or RoCE fabric carries GPU-to-GPU traffic between nodes.

**Ironic.** Ironic manages the physical servers through their BMCs, using standard interfaces such as Redfish (with IPMI as a fallback). It enrols nodes, inspects their hardware, deploys images, controls power and, between tenants, runs the configured cleaning steps. These can erase disks and reset firmware and BIOS settings to a known-good baseline. Each node is a managed asset with a clear lifecycle, shown in [Figure 4](#figure-4).

<figure id="figure-4">
  <a href="/img/sovereign-ai/figure-4.png" target="_blank" rel="noopener noreferrer" aria-label="Open figure 4 at full size in a new tab">
    <img src="/img/sovereign-ai/figure-4.png" alt="Ironic enrols, inspects, schedules, deploys and cleans a GPU server. Its network connections change at each stage." width="2045" height="876" loading="lazy" decoding="async" />
    <span class="ai-zoom">View full size</span>
  </a>
  <figcaption><strong>Figure 4.</strong> Bare-metal GPU node lifecycle and network attachment</figcaption>
</figure>

**Nova, Placement and Keystone.** Ironic is exposed through Nova, so a bare-metal server is an ordinary instance. Each GPU server type is mapped to a custom resource class and a bare-metal flavor, so one flavor request consumes exactly one physical node. Scheduling, quotas, RBAC and metering therefore work as they do for VMs, and a single cloud can offer GPU bare metal, GPU VMs (PCI passthrough, vGPU) and CPU VMs from the same catalogue and the same control plane.

**Networking.** Neutron with OVN provides tenant networks, routers, security policy and floating IPs. For bare metal, Neutron's baremetal integration reconfigures the physical switch ports, so a server moves automatically between the provisioning, cleaning and tenant networks and tenants cannot see each other's traffic. A tenant can own several subnets, each mapped to a pool of servers, with access control applied per subnet. Operators can extend Neutron and OVN so that a cluster of bare-metal GPU servers reaches the internet securely and with traffic control, as FPT Smart Cloud does in its Metal Cloud service. The compute fabric is partitioned per tenant (for example with InfiniBand partition keys) so that one tenant's training traffic is isolated from another's.

**Storage and images.** Glance holds operating system images with GPU drivers and CUDA libraries included where required. Ironic can deploy images to local disks or [boot from a Cinder volume over iSCSI](https://docs.openstack.org/ironic/latest/admin/boot-from-volume.html) on supported hardware. Local NVMe provides scratch space for datasets and checkpoints. Operators can [configure Ironic cleaning](https://docs.openstack.org/ironic/latest/admin/cleaning.html) to erase disks between tenants. Shared datasets and checkpoints live on a shared or parallel file system, such as CephFS through Manila or a commercial parallel file system (FPT uses VAST and DDN). S3-compatible object storage holds datasets and models.

**Platforms on top.** The tenant owns the server and chooses what runs on it. Typical choices are a Slurm cluster for batch scheduling, Kubernetes with the NVIDIA GPU Operator (built by the tenant, or provided as a managed service using Magnum or Cluster API), or a cluster manager such as NVIDIA Base Command Manager. Several bare-metal nodes can be grouped into a managed GPU cluster, which gives a research team a ready-to-use training environment without exposing it to the underlying infrastructure.

**Choosing the right GPU mode.** Bare metal sits at one end of a spectrum within the same cloud. It gives maximum performance, the full NVLink/NVSwitch topology and the complete fabric, at the cost of coarse allocation (a whole server, typically 8 GPUs) and a longer provisioning time than a VM. PCI passthrough VMs, vGPU and MIG slices suit smaller or bursty workloads, such as inference, notebooks and lightweight training. Operators typically run both and let projects choose the right unit of allocation.

**Reference deployment.** FPT Smart Cloud, a member of the OpenInfra Foundation, operates a comparable bare-metal GPU service, Metal Cloud, alongside its OpenStack public cloud. A server has 8 NVIDIA H100 SXM5 GPUs (640 GB of GPU memory), dual Intel Xeon Platinum CPUs, 8 x 3.84 TB NVMe drives and 8 x 400G NVIDIA InfiniBand ports. It is dedicated to a single tenant and offered by reservation or pay-as-you-go. The same operator runs a 127-node NVIDIA H200 cluster (1,016 GPUs) in Japan.

<h2 id="gateway">Gateway for Bare Metal</h2>

Bare-metal GPU servers sit outside the virtual overlay. Each tenant's servers are attached to dedicated VLANs, so they do not automatically receive the routing, NAT, public addressing and traffic controls that virtual machines get from OpenStack. The Gateway for Bare Metal closes this gap. It is a managed network service that securely connects a cluster of bare-metal GPU servers to the internet and to other cloud services, with traffic control. It has two roles: a network router, which sets up routing, NAT and public addresses for traffic from the servers, and network security, which restricts traffic to and from the servers with tenant-defined rules.

To stay native to the platform, the Gateway is built from OpenStack's own networking components rather than a separate appliance: Neutron and OVN for routing, the Neutron FWaaS v2 API for firewall objects, and an open-source SDN controller that turns firewall policy into flow rules on the gateway data plane. Tenants and operators work with standard OpenStack objects and a self-service portal, and the controller details stay behind the API.

<figure id="figure-5">
  <a href="/img/sovereign-ai/figure-5.png" target="_blank" rel="noopener noreferrer" aria-label="Open figure 5 at full size in a new tab">
    <img src="/img/sovereign-ai/figure-5.png" alt="OpenStack APIs and Neutron manage gateway nodes that route traffic between tenant networks and external services." width="2047" height="1525" loading="lazy" decoding="async" />
    <span class="ai-zoom">View full size</span>
  </a>
  <figcaption><strong>Figure 5.</strong> Gateway for Bare Metal, reference architecture</figcaption>
</figure>

**Tenant model.** One project is one VPC with one virtual router. Inside it, a tenant has one or more VLAN-backed subnets, and each subnet is a pool of bare-metal servers. A network ACL is attached to a subnet, so its rules apply to the whole server pool, and a project can hold several ACLs.

**Gateway nodes.** A high-availability group of three or more network nodes per GPU cluster hosts the routers, NAT and the firewall data plane, and north-south traffic is centralised there. GPU servers therefore need only their tenant network and compute-fabric connections. They need no extra external uplinks, switches or cabling per rack, and the same servers can move between training, inference and rental use without re-cabling.

**Stateful by default.** Network ACLs are stateful, so return traffic is allowed automatically and tenants write only the simple allow rules they need. Connection state is kept separately for each tenant, so tenants cannot affect each other.

**One network for servers and VMs.** Bare-metal servers and GPU VMs in the same VPC can reach each other, and VMs can receive floating IPs, so a project that mixes both behaves as a single network.

**Protecting the shared control plane.** Network operations are rate-limited and rule counts are capped per tenant at the portal and API layer, so a burst of changes from one tenant cannot degrade the shared network. The gateway group runs in high availability so that the loss of a node does not interrupt tenant traffic.

**Third-party firewalls.** Tenants that need deeper inspection can place a pair of third-party firewall appliances in the gateway role. The appliances run as a high-availability pair, public addresses are reserved as floating IPs and allowed on the pair, and an existing tenant can migrate from the native gateway in a planned maintenance window. The native gateway and the appliances can also run side by side during the transition.

<div class="ai-table" role="region" aria-label="Table 1. Gateway for Bare Metal features" tabindex="0">
  <table>
    <caption>Table 1. Gateway for Bare Metal features</caption>
    <thead><tr><th scope="col">Category</th><th scope="col">Capability</th><th scope="col">Description</th></tr></thead>
    <tbody>
      <tr><td>Routing</td><th scope="row">Gateway (NAT)</th><td>Internet connectivity for bare-metal subnets through the VPC router</td></tr>
      <tr><td>Routing</td><th scope="row">Floating IPs</th><td>Public addresses for servers, including several per private address</td></tr>
      <tr><td>Routing</td><th scope="row">Centralised north-south path</th><td>External traffic handled at the gateway nodes, so GPU nodes need no external uplinks</td></tr>
      <tr><td>Routing</td><th scope="row">Router zones</th><td>Traffic planned per availability zone, so each zone keeps its traffic within its own nodes</td></tr>
      <tr><td>Security</td><th scope="row">Network ACL</th><td>Stateful, subnet-level, inbound and outbound rules, evaluated in rule-number order</td></tr>
      <tr><td>Security</td><th scope="row">Port-range rules</th><td>Single ports or ranges in one rule, with per-tenant limits to protect the data plane</td></tr>
      <tr><td>Security</td><th scope="row">Tenant isolation</th><td>Dedicated VLAN per subnet and per-tenant connection state</td></tr>
      <tr><td>Security</td><th scope="row">Advanced ACL actions (roadmap)</th><td>Deny rules, enabling and disabling rules, tagging, and cloning an ACL</td></tr>
      <tr><td>Management</td><th scope="row">Action logs and monitoring</th><td>User activity logs and bandwidth monitoring in the portal (traffic logs are in the roadmap)</td></tr>
      <tr><td>Management</td><th scope="row">API guard</th><td>Rate limits and quotas that protect the shared network from bursts</td></tr>
      <tr><td>Service integration</td><th scope="row">VPN, load balancer, Direct Connect</th><td>Site-to-site VPN, load balancing and private dedicated connectivity to the customer</td></tr>
      <tr><td>Service integration</td><th scope="row">Third-party firewall</th><td>Optional high-availability firewall pair for advanced inspection, with a migration path from the native gateway</td></tr>
    </tbody>
  </table>
</div>

The foundation covers routing, network ACLs and service integration. Enhancements add logging, monitoring and richer ACL actions.

Gateway ACLs are designed to feel familiar to users of hyperscaler clouds. Table 2 compares them with the three AWS constructs that users most often use to control traffic. It is based on the design team's market research and is a snapshot, as hyperscaler features change over time.

<div class="ai-table" role="region" aria-label="Table 2. Gateway network ACLs and AWS network security features" tabindex="0">
  <table>
    <caption>Table 2. Gateway network ACLs and AWS network security features</caption>
    <thead><tr><th scope="col">Feature</th><th scope="col">AWS security groups</th><th scope="col">AWS network ACL</th><th scope="col">AWS Network Firewall</th><th scope="col">Gateway network ACL</th></tr></thead>
    <tbody>
      <tr><th scope="row">Protection level</th><td>Instance</td><td>Subnet</td><td>VPC (traffic inspection)</td><td>Subnet (server pool)</td></tr>
      <tr><th scope="row">State</th><td>Stateful</td><td>Stateless</td><td>Stateful and stateless</td><td>Stateful</td></tr>
      <tr><th scope="row">OSI layers</th><td>3 and 4</td><td>3 and 4</td><td>3 to 7</td><td>3 and 4</td></tr>
      <tr><th scope="row">Rule actions</th><td>Allow only</td><td>Allow and deny</td><td>Allow, deny and alert</td><td>Allow (deny planned)</td></tr>
      <tr><th scope="row">Association</th><td>Many instances</td><td>Many subnets</td><td>Many subnets</td><td>One subnet per ACL. The subnet cannot be changed</td></tr>
      <tr><th scope="row">Rule matching</th><td>IP, port and protocol. Other groups and prefix lists can also serve as sources.</td><td>Rule number, protocol, port, CIDR</td><td>Policy and rule groups, IPS/IDS-style rules, domain filtering</td><td>Rule number, protocol, port or range, IPv4 CIDR</td></tr>
      <tr><th scope="row">IP versions</th><td>IPv4 and IPv6</td><td>IPv4 and IPv6</td><td>IPv4 and IPv6</td><td>IPv4 only</td></tr>
      <tr><th scope="row">Default behaviour</th><td>Inbound from group members only. All outbound allowed</td><td>All inbound and outbound allowed</td><td>No default rules</td><td>All inbound and outbound IPv4 allowed</td></tr>
      <tr><th scope="row">Advanced inspection</th><td>Not available</td><td>Not available</td><td>IPS/IDS, FQDN filtering, protocol detection</td><td>Third-party firewall in the gateway role</td></tr>
    </tbody>
  </table>
</div>

**Where the Gateway fits.** A Gateway ACL combines the simplicity of a security group (stateful, allow rules) with the subnet-level scope of a network ACL, which suits how bare-metal servers are grouped in pools. Hyperscalers offer a managed firewall service for deep inspection, while the Gateway delivers the same outcome through third-party firewall appliances that tenants can choose and run in high availability. Today the Gateway is IPv4-only, allows one ACL per subnet and is allow-rule first, which keeps rule evaluation simple and predictable. Because the whole stack is open source and runs on infrastructure the operator controls, the same capabilities can be offered by a sovereign provider without depending on a hyperscaler's proprietary network services.

<h2 id="use-cases">Key use cases</h2>

**Large-scale distributed training and pre-training.** AI research teams and ML engineers train or continue pre-training large models across many GPU nodes, where step time depends on GPU-to-GPU bandwidth. Whole servers with NVLink inside the node and InfiniBand or RoCE between nodes avoid virtualisation overhead on the critical path. Because the training data and the resulting model weights stay on infrastructure the organisation controls, both remain under its jurisdiction.

**HPC and AI batch with Slurm.** National and university computing centres, and research groups, run queued jobs such as simulation coupled with AI models, genomics and large batch inference. Bare-metal nodes are enrolled into a Slurm cluster, optionally with a parallel file system. The pooled capacity is shared between projects through OpenStack quotas and can grow by enrolling new nodes.

**Managed GPU clusters for platform teams.** Platform and MLOps teams need a multi-node Kubernetes or Slurm environment without running the infrastructure themselves. A group of bare-metal GPU nodes is provisioned together and delivered with a ready control plane, with Kubernetes upgrades and autoscaling handled by the platform. The same pattern works as a service that a sovereign cloud provider offers to its customers.

**Multi-GPU and latency-sensitive inference.** Serving very large models, or workloads with strict latency or throughput targets, can require all the GPUs in a node, with their NVLink interconnect, behind a single endpoint. Bare metal provides that without sharing a node with other tenants, and the same cloud can scale smaller models out on GPU VMs behind a load balancer.

**Dedicated, single-tenant and regulated environments.** Public-sector, healthcare, financial and defence organisations may require that no other tenant ever shares their physical host. A bare-metal server gives hardware-level isolation, and operators can configure cleaning and firmware resets before reassigning the node. This makes it easier to give auditors clear evidence of separation, and to offer long-term reserved capacity with predictable performance.

<h2 id="benefits">Benefits of OpenInfra</h2>

**Native performance with cloud operations.** Tenants get the full performance of the GPUs, CPUs, local NVMe and fabric, with no hypervisor overhead, while still provisioning through self-service APIs, a dashboard, Terraform/OpenTofu or the CLI in minutes rather than via hardware tickets.

**Strong isolation.** Each server is dedicated to a single tenant. Network isolation is enforced on the physical switch ports and the compute fabric, and automated cleaning can remove data and reset firmware between tenants.

**One control plane for every GPU mode.** Bare metal, GPU passthrough VMs, vGPU/MIG and CPU VMs share the same identity, quotas, networks, images, metering and audit logs. Capacity can be moved between modes as demand changes, and skills and tooling are shared across them.

**Vendor independence.** Ironic talks to servers over open standards such as Redfish and IPMI, and works with hardware from multiple vendors and GPU generations. The tenant's operating system, drivers and AI platform are its own choice, and every layer, from provisioning to scheduling, is open source with upstream APIs. This keeps credible alternatives available at each layer.

**Efficient lifecycle at scale.** Enrolment, inspection, deployment, cleaning, firmware updates and repair follow one documented, automatable lifecycle. Operators can add new GPU generations, or replace failed nodes, through the same pipeline used for the rest of the cloud (for example Kayobe and Kolla-Ansible).

**Open governance and community.** Ironic is developed under the OpenInfra Foundation's multi-stakeholder governance and is used by many operators for bare metal at scale. No single supplier can withdraw it or change its direction, and organisations that contribute upstream gain influence over the features they depend on.
