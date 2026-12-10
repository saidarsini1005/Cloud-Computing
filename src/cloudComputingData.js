export const course = {
  code: "22IT102003",
  title: "Cloud Computing",
  credits: "L:3 T:0 P:2 S:0 C:4",
  yearSemester: "III B.Tech & VI Semester (Dept. of DS)",
  contactHours: "45 Hours",
  instructor: "Mr. S. Bosubabu",
  email: "bosubabu.s@mbu.asia",
  academicYear: "2025-26",
  dateOfIssue: "07.12.2026",
};

export const outcomes = [
  "Explain cloud computing fundamentals, virtualization concepts, and hypervisor architectures.",
  "Compare cloud deployment and service models and describe service-oriented architectures.",
  "Evaluate cloud services, identity and content delivery, and capacity planning strategies.",
  "Select Platform as a Service technologies for application development and deployment.",
  "Configure Infrastructure as a Service resources and cloud storage for common workloads.",
  "Design and assess scalable, secure cloud architectures through experiential learning.",
];

export const evaluations = [
  { item: "Mid Term 1", marks: "30M" },
  { item: "Mid Term 2", marks: "30M" },
  { item: "End Term", marks: "50M" },
  { item: "Experiential Learning", marks: "20M" },
];

export const modules = [
  {
    id: 1, title: "Fundamental Cloud Computing and Virtualization", periods: 10, outcome: "CO1", pages: [1, 24],
    topics: ["Origin, influences, and evolution of cloud computing", "NIST cloud definition, essential characteristics, and reference model", "Horizontal and vertical scaling", "Type 1 and Type 2 hypervisors", "Hardware, OS-level, server, storage, network, desktop, application, and data virtualization", "Parallelization, Xen Dom0 / DomU, VMware, and Microsoft Hyper-V"],
    summary: "Build the conceptual foundation for cloud computing, then connect virtualization, resource abstraction, and parallel workloads to real hypervisor designs.",
  },
  {
    id: 2, title: "Understanding Cloud Models and Architectures", periods: 8, outcome: "CO2", pages: [25, 31],
    topics: ["Public, private, community, and hybrid cloud", "IaaS, PaaS, and SaaS service models", "Service-oriented architecture (SOA)", "Seven principles of service orientation", "Elastic and on-demand computing"],
    summary: "Compare deployment choices and service layers, then examine SOA principles and the elastic, metered nature of cloud resources.",
  },
  {
    id: 3, title: "Understanding Cloud Services, Applications and Capacity Planning", periods: 9, outcome: "CO3", pages: [32, 40],
    topics: ["SaaS, PaaS, Open SaaS, and enterprise service buses", "IDaaS: SSO, SAML, OAuth, and OpenID", "CaaS, GDPR, and HIPAA considerations", "Capacity planning baselines and system metrics", "RRDTool and time-series monitoring"],
    summary: "Explore application and identity services, compliance requirements, and how measured baselines inform cloud capacity planning.",
  },
  {
    id: 4, title: "Exploring Platform as a Service (PaaS)", periods: 10, outcome: "CO4", pages: [41, 56],
    topics: ["Drupal, Eccentex AppBase 3.0, Squarespace, WaveMaker, and Wolf Frameworks", "Google App Engine, Cloud Functions, Cloud Run, and Firebase", "Microsoft Azure App Service and Azure Functions", "Azure Kubernetes Service (AKS)", "Azure Fabric Controller and AppFabric"],
    summary: "Survey developer platforms across vendors, including managed app runtimes, event-driven functions, container orchestration, and supporting services.",
  },
  {
    id: 5, title: "Exploring Infrastructure as a Service (IaaS)", periods: 8, outcome: "CO5", pages: [57, 77],
    topics: ["AWS EC2 AMIs, instance pricing, security groups, and SSH", "Amazon S3 storage classes and lifecycle policies", "Elastic Block Store (EBS)", "Amazon S3 Glacier and Amazon CloudFront", "Amazon SimpleDB and Amazon RDS"],
    summary: "Provision compute, secure network access, and select storage and database services for common cloud deployment patterns.",
  },
];

export const experiments = [
  {
    id: 1, title: "VirtualBox Ubuntu Virtual Machine", category: "IaaS · Virtualization",
    overview: "Create a VirtualBox virtual machine with Ubuntu 14 LTS, 2 GB of RAM, and a 200 GB virtual hard disk. Inspect the guest configuration and verify the operating system boots.",
    architecture: ["Host computer", "VirtualBox Type 2 hypervisor", "Ubuntu 14 LTS guest · 2 GB RAM · 200 GB disk", "Boot verification and resource inspection"],
    starter: { python: "vm_name = \"Ubuntu14-Lab\"\nram_gb = 2\nstorage_gb = 200\nprint(f\"Plan: {vm_name} | {ram_gb} GB RAM | {storage_gb} GB disk\")", java: "class VmPlan {\n  public static void main(String[] args) {\n    String name = \"Ubuntu14-Lab\";\n    int ramGb = 2, storageGb = 200;\n    System.out.println(name + \" | \" + ramGb + \" GB RAM | \" + storageGb + \" GB disk\");\n  }\n}", cpp: "#include <iostream>\nint main() {\n  std::cout << \"Ubuntu14-Lab | 2 GB RAM | 200 GB disk\\\\n\";\n}", bash: "VM_NAME=\"Ubuntu14-Lab\"\nprintf 'Plan: %s | 2 GB RAM | 200 GB disk\\\\n' \"$VM_NAME\"" },
  },
  {
    id: 2, title: "Windows Virtual PC Machine", category: "IaaS · Virtualization",
    overview: "Create a Windows guest virtual machine using Virtual PC, assign 2 GB of RAM and a 200 GB virtual hard disk, then verify its virtual hardware and boot state.",
    architecture: ["Host computer", "Virtual PC hypervisor", "Windows guest · 2 GB RAM · 200 GB disk", "Guest boot and configuration check"],
    starter: { python: "guest = {\"os\": \"Windows\", \"ram_gb\": 2, \"disk_gb\": 200}\nprint(\"Virtual PC guest:\", guest)", java: "import java.util.Map;\nclass VmPlan {\n  public static void main(String[] args) {\n    System.out.println(Map.of(\"os\", \"Windows\", \"ram_gb\", 2, \"disk_gb\", 200));\n  }\n}", cpp: "#include <iostream>\nint main() {\n  std::cout << \"Windows guest | 2 GB RAM | 200 GB disk\\\\n\";\n}", bash: "printf 'Virtual PC guest: Windows | 2 GB RAM | 200 GB disk\\\\n'" },
  },
  {
    id: 3, title: "AWS Virtual Private Cloud", category: "AWS · Networking",
    overview: "Build a VPC in the AWS Management Console. Create subnets, associate a route table, attach an Internet Gateway, and verify routing and network boundaries.",
    architecture: ["AWS Region", "VPC CIDR block", "Public and private subnets", "Route table + Internet Gateway", "Route and reachability validation"],
    starter: { python: "vpc = {\"cidr\": \"10.0.0.0/16\", \"subnets\": [\"10.0.1.0/24\", \"10.0.2.0/24\"], \"internet_gateway\": True}\nprint(\"VPC design:\", vpc)", java: "class VpcPlan {\n  public static void main(String[] args) {\n    System.out.println(\"VPC 10.0.0.0/16 | subnets 10.0.1.0/24, 10.0.2.0/24 | IGW attached\");\n  }\n}", cpp: "#include <iostream>\nint main() {\n  std::cout << \"VPC 10.0.0.0/16 -> subnets -> route table -> Internet Gateway\\\\n\";\n}", bash: "printf '%s\\\\n' 'VPC 10.0.0.0/16 -> subnets -> route table -> Internet Gateway'" },
  },
  {
    id: 4, title: "EC2 Bookstore Web Server", category: "AWS · Compute",
    overview: "Launch an EC2 instance with approximately 2 GB RAM and a 200 GB EBS volume. Connect securely, build a home page for an online bookstore, and verify the web server.",
    architecture: ["EC2 instance + AMI", "Security group with required web access", "SSH administration", "EBS volume", "Bookstore landing page"],
    starter: { python: "books = [\"Cloud Atlas\", \"Data in the Upside Down\", \"The Pragmatic Programmer\"]\nprint(\"Hawkins Books\")\nfor title in books:\n    print(\"-\", title)", java: "import java.util.List;\nclass Bookstore {\n  public static void main(String[] args) {\n    System.out.println(\"Hawkins Books\");\n    List.of(\"Cloud Atlas\", \"Data in the Upside Down\", \"The Pragmatic Programmer\").forEach(System.out::println);\n  }\n}", cpp: "#include <iostream>\nint main() {\n  std::cout << \"Hawkins Books\\\\n- Cloud Atlas\\\\n- Data in the Upside Down\\\\n\";\n}", bash: "printf '%s\\\\n' 'Hawkins Books' '- Cloud Atlas' '- Data in the Upside Down'" },
  },
  {
    id: 5, title: "Amazon S3 Static Catalogue Hosting", category: "AWS · Storage",
    overview: "Create a catalogue page for an online bookstore, configure an Amazon S3 bucket for static website hosting, upload the assets, and validate access using an appropriate access policy.",
    architecture: ["Book catalogue HTML and assets", "S3 bucket", "Static website hosting", "Access policy and object upload", "Endpoint verification"],
    starter: { python: "catalogue = [{\"title\": \"Cloud Atlas\", \"price\": 18}, {\"title\": \"Signal Lost\", \"price\": 24}]\nfor book in catalogue:\n    print(f\"{book['title']}: ${book['price']}\")", java: "class Catalogue {\n  public static void main(String[] args) {\n    System.out.println(\"Cloud Atlas — $18\");\n    System.out.println(\"Signal Lost — $24\");\n  }\n}", cpp: "#include <iostream>\nint main() {\n  std::cout << \"Cloud Atlas — $18\\\\nSignal Lost — $24\\\\n\";\n}", bash: "printf '%s\\\\n' 'Cloud Atlas — $18' 'Signal Lost — $24'" },
  },
  {
    id: 6, title: "S3-Triggered AWS Lambda Function", category: "AWS · Serverless",
    overview: "Create an event-driven Lambda function triggered by an object upload to S3. Upload a test object and inspect the invocation and application logs in Amazon CloudWatch.",
    architecture: ["S3 source bucket", "Object-created event notification", "Lambda execution role and function", "Test object upload", "CloudWatch Logs review"],
    starter: { python: "def handler(event):\n    records = event.get(\"Records\", [])\n    print(f\"Received {len(records)} storage event(s)\")\n    return {\"status\": \"processed\", \"count\": len(records)}\n\nprint(handler({\"Records\": [{\"eventName\": \"ObjectCreated:Put\"}]}))", java: "import java.util.List;\nclass LambdaDemo {\n  public static void main(String[] args) {\n    List<String> records = List.of(\"ObjectCreated:Put\");\n    System.out.println(\"Received \" + records.size() + \" storage event(s)\");\n  }\n}", cpp: "#include <iostream>\nint main() {\n  std::cout << \"Received 1 storage event: ObjectCreated:Put\\\\n\";\n}", bash: "EVENT_NAME=\"ObjectCreated:Put\"\nprintf 'Lambda event: %s\\\\n' \"$EVENT_NAME\"\nprintf '%s\\\\n' 'Review the invocation in CloudWatch Logs'" },
  },
  {
    id: 7, title: "Amazon DynamoDB Operations", category: "AWS · NoSQL",
    overview: "Use the AWS Console or SDK to create a DynamoDB table, add records, query by key, and delete the table when the exercise is complete.",
    architecture: ["Table + partition key", "Put sample items", "Query matching records", "Verify returned data", "Delete table after review"],
    starter: { python: "items = [{\"id\": \"book-01\", \"title\": \"Cloud Atlas\"}, {\"id\": \"book-02\", \"title\": \"Signal Lost\"}]\nresult = [item for item in items if item[\"id\"].startswith(\"book-\")]\nprint(\"Query result:\", result)", java: "import java.util.List;\nclass TableDemo {\n  public static void main(String[] args) {\n    List<String> rows = List.of(\"book-01 | Cloud Atlas\", \"book-02 | Signal Lost\");\n    rows.forEach(System.out::println);\n  }\n}", cpp: "#include <iostream>\nint main() {\n  std::cout << \"Query result: book-01 | Cloud Atlas\\\\nbook-02 | Signal Lost\\\\n\";\n}", bash: "printf '%s\\\\n' 'Create table: Books (partition key: id)' 'Put items -> Query by id -> Delete table'" },
  },
  {
    id: 8, title: "Google Cloud Pub/Sub & Dialogflow", category: "GCP · Messaging + AI",
    overview: "Part A: configure a Pub/Sub topic and subscription, publish messages, and pull them. Part B: create a Dialogflow quote intent and connect a Google Assistant response.",
    architecture: ["Publisher", "Pub/Sub topic + subscription", "Pull and acknowledge messages", "Dialogflow quote intent", "Assistant response"],
    starter: { python: "messages = [\"The future is not set.\", \"Keep exploring.\"]\nfor message in messages:\n    print(\"Published:\", message)\nprint(\"Subscriber pulled\", len(messages), \"messages\")", java: "import java.util.List;\nclass PubSubDemo {\n  public static void main(String[] args) {\n    List.of(\"The future is not set.\", \"Keep exploring.\").forEach(m -> System.out.println(\"Published: \" + m));\n  }\n}", cpp: "#include <iostream>\nint main() {\n  std::cout << \"Published: The future is not set.\\\\nPublished: Keep exploring.\\\\nSubscriber pulled 2 messages\\\\n\";\n}", bash: "printf '%s\\\\n' 'Create topic -> Create subscription -> Publish -> Pull -> Acknowledge'" },
  },
  {
    id: 9, title: "IBM Cloud and Watson Assistant", category: "IBM Cloud · AI",
    overview: "Write and run a Python program in Watson Studio, deploy an application to IBM Cloud, and build a simple conversational flow in Watson Assistant.",
    architecture: ["Watson Studio notebook", "Python application", "IBM Cloud deployment", "Watson Assistant intents", "End-to-end chat test"],
    starter: { python: "def reply(intent):\n    responses = {\"greeting\": \"Welcome to the lab.\", \"help\": \"How can I help?\"}\n    return responses.get(intent, \"I didn't recognize that intent.\")\n\nprint(reply(\"greeting\"))", java: "import java.util.Map;\nclass AssistantDemo {\n  public static void main(String[] args) {\n    Map<String, String> replies = Map.of(\"greeting\", \"Welcome to the lab.\", \"help\", \"How can I help?\");\n    System.out.println(replies.getOrDefault(\"greeting\", \"No matching intent\"));\n  }\n}", cpp: "#include <iostream>\nint main() {\n  std::cout << \"Intent: greeting\\\\nResponse: Welcome to the lab.\\\\n\";\n}", bash: "printf '%s\\\\n' 'Watson Studio -> Build Python app -> Deploy to IBM Cloud -> Test Assistant'" },
  },
  {
    id: 10, title: "CloudAnalyst: Broker & Load Balancing", category: "Simulation · Capacity",
    overview: "Configure two data centers in different regions, 10–20 physical hosts each, 6–10 user bases, and a workload with instruction lengths of 100–250. Compare service broker and load balancing policies.",
    architecture: ["Two regional data centers", "Host and VM configuration", "6–10 user bases", "100–250 instruction-length workload", "Compare broker and balancing policies"],
    starter: { python: "regions = {\"us-east\": {\"hosts\": 12}, \"asia-south\": {\"hosts\": 16}}\nuser_bases = 8\ninstruction_length = 180\nprint(\"Regions:\", regions)\nprint(\"User bases:\", user_bases, \"| instruction length:\", instruction_length)", java: "import java.util.Map;\nclass CloudAnalystPlan {\n  public static void main(String[] args) {\n    System.out.println(Map.of(\"us-east hosts\", 12, \"asia-south hosts\", 16, \"user bases\", 8, \"instruction length\", 180));\n  }\n}", cpp: "#include <iostream>\nint main() {\n  std::cout << \"Data centers: 2 | Hosts: 12, 16 | User bases: 8 | Instruction length: 180\\\\n\";\n}", bash: "printf '%s\\\\n' 'Data centers: 2' 'Physical hosts: 12 and 16' 'User bases: 8' 'Instruction length: 180'" },
  },
  {
    id: 11, title: "IoT Telemetry with ThingSpeak", category: "IoT · Monitoring",
    overview: "Connect a device or simulator to ThingSpeak, publish telemetry fields, monitor channel updates, and visualize the resulting time-series data.",
    architecture: ["IoT device or telemetry simulator", "ThingSpeak channel + API credentials", "Periodic field updates", "Channel monitoring", "Time-series visualization"],
    starter: { python: "telemetry = [{\"temperature\": 22.4, \"humidity\": 48}, {\"temperature\": 23.1, \"humidity\": 46}]\nfor sample in telemetry:\n    print(\"Temperature:\", sample[\"temperature\"], \"°C | Humidity:\", sample[\"humidity\"], \"%\")", java: "class TelemetryDemo {\n  public static void main(String[] args) {\n    System.out.println(\"Temperature: 22.4 C | Humidity: 48%\");\n    System.out.println(\"Temperature: 23.1 C | Humidity: 46%\");\n  }\n}", cpp: "#include <iostream>\nint main() {\n  std::cout << \"Temperature: 22.4 C | Humidity: 48%\\\\nTemperature: 23.1 C | Humidity: 46%\\\\n\";\n}", bash: "printf '%s\\\\n' 'Device -> ThingSpeak channel -> Field updates -> Time-series chart'" },
  },
  {
    id: 12, title: "Mini Project: Scalable Cloud Application", category: "Mini project · Teams of 3",
    overview: "Design and deploy a multi-tier application with a maximum of three team members. Document its architecture, scaling strategy, security boundaries, deployment, and validation evidence.",
    architecture: ["Presentation tier", "Application/API tier", "Managed data tier", "Load balancing + scaling plan", "Security, monitoring, and deployment evidence"],
    starter: { python: "tiers = [\"Web / presentation\", \"Application API\", \"Managed database\"]\nfor index, tier in enumerate(tiers, start=1):\n    print(f\"Tier {index}: {tier}\")\nprint(\"Team size limit: 3\")", java: "import java.util.List;\nclass ArchitecturePlan {\n  public static void main(String[] args) {\n    List.of(\"Web / presentation\", \"Application API\", \"Managed database\").forEach(System.out::println);\n    System.out.println(\"Team size limit: 3\");\n  }\n}", cpp: "#include <iostream>\nint main() {\n  std::cout << \"Presentation -> Application/API -> Managed data\\\\nScale horizontally; secure and monitor each tier\\\\nTeam size limit: 3\\\\n\";\n}", bash: "printf '%s\\\\n' 'Presentation -> Application/API -> Managed data' 'Add load balancing, scaling, security and monitoring' 'Team size limit: 3'" },
  },
];

export const quickJumps = modules.map(({ id, pages }) => ({ id, title: `Module ${id}`, page: pages[0], endPage: pages[1] }));
