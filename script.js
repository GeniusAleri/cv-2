// =========================================================
// PORTOFOLIO GENIUS ALERI READYANE
// Edit bagian CONFIG di bawah untuk mengganti data profil.
// =========================================================

const CONFIG = {
  whatsappNumber: "6281341520997", // Format internasional tanpa tanda + atau spasi
  whatsappMessage: "Halo Genius, saya melihat portofolio Anda dan ingin berdiskusi mengenai peluang profesional.",
  email: "geniusaleri17@gmail.com"
};

const projectDetails = {
  school: {
    category: "01 / NETWORKING",
    title: "School Network Infrastructure",
    description: "Proyek perancangan dan simulasi infrastruktur jaringan sekolah menggunakan Cisco Packet Tracer. Jaringan dirancang dengan segmentasi berdasarkan fungsi pengguna dan perangkat.",
    focus: [
      "Segmentasi jaringan menggunakan VLAN untuk Lab, Guru, Kepala Sekolah, Server, Printer, Guest, dan Management.",
      "Inter-VLAN routing menggunakan konsep router-on-a-stick.",
      "Layanan DHCP, DNS, NAT, dan access control untuk membatasi akses jaringan Guest.",
      "Pengujian konektivitas antarsekmen dan akses ke jaringan luar."
    ],
    tags: ["Cisco Packet Tracer", "VLAN", "Routing", "DHCP", "DNS", "NAT", "ACL"]
  },
  mikrotik: {
    category: "02 / NETWORKING",
    title: "MikroTik Home Lab",
    description: "Praktik mandiri menggunakan MikroTik hAP lite untuk memahami konfigurasi dasar router dan konektivitas internet.",
    focus: [
      "Konfigurasi koneksi WAN melalui jaringan router/modem utama.",
      "Konfigurasi NAT untuk akses internet dari jaringan lokal.",
      "Pengujian konektivitas dan troubleshooting dasar.",
      "Eksplorasi antarmuka WinBox dan RouterOS."
    ],
    tags: ["MikroTik hAP lite", "RouterOS", "WinBox", "WAN", "NAT"]
  },
  olt: {
    category: "03 / ISP & OLT",
    title: "ISP Infrastructure & OLT",
    description: "Praktik dan eksplorasi perangkat serta konsep jaringan akses fiber optik di lingkungan ISP.",
    focus: [
      "Mengenal fungsi dan komponen perangkat OLT.",
      "Eksplorasi konfigurasi dan segmentasi VLAN pada layanan jaringan.",
      "Mempelajari hubungan OLT, ONU/ONT, dan jaringan distribusi.",
      "Troubleshooting dasar dan pemeriksaan parameter perangkat."
    ],
    tags: ["ZTE OLT", "GPON", "ONU/ONT", "VLAN", "ISP"]
  },
  monitoring: {
    category: "04 / ISP & OLT",
    title: "Network Monitoring",
    description: "Eksplorasi monitoring perangkat dan trafik jaringan, termasuk pemahaman protokol SNMP serta peran OID dan MIB.",
    focus: [
      "Memahami konsep monitoring perangkat jaringan.",
      "Mempelajari SNMP, OID, dan fungsi file MIB.",
      "Mengenal pemantauan trafik dan status perangkat menggunakan PRTG.",
      "Menganalisis informasi perangkat untuk kebutuhan operasional jaringan."
    ],
    tags: ["PRTG", "SNMP", "OID", "MIB", "Network Monitoring"]
  },
  excel: {
    category: "05 / PRODUCTIVITY",
    title: "Excel Automation",
    description: "Pengolahan dan otomatisasi data menggunakan Microsoft Excel untuk membantu pekerjaan administrasi dan teknis.",
    focus: [
      "Mengolah dan memfilter data menggunakan formula Excel.",
      "Melakukan pencocokan data serta pemetaan nama layanan ke alamat IP.",
      "Membuat form survey perangkat rack OLT.",
      "Mengeksplorasi VBA untuk meningkatkan interaksi dan efisiensi pengisian form."
    ],
    tags: ["Microsoft Excel", "FILTER", "COUNTIF", "Lookup", "VBA"]
  }
};

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// WhatsApp link with editable prefilled message
const whatsappButton = document.getElementById("whatsappButton");
whatsappButton.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;

// Project filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectCount = document.getElementById("projectCount");

function filterProjects(filter) {
  let visible = 0;
  projectCards.forEach(card => {
    const show = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("is-hidden", !show);
    if (show) visible++;
  });
  projectCount.textContent = `${String(visible).padStart(2, "0")} PROJECTS`;
}
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    filterProjects(button.dataset.filter);
  });
});

// Project detail modal
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalFocus = document.getElementById("modalFocus");
const modalTags = document.getElementById("modalTags");

function openProject(key) {
  const data = projectDetails[key];
  if (!data) return;
  modalCategory.textContent = data.category;
  modalTitle.textContent = data.title;
  modalDescription.textContent = data.description;
  modalFocus.replaceChildren(...data.focus.map(item => {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  }));
  modalTags.replaceChildren(...data.tags.map(tag => {
    const span = document.createElement("span");
    span.textContent = tag;
    return span;
  }));
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalClose.focus();
}
function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}
document.querySelectorAll(".project-open").forEach(button => {
  button.addEventListener("click", () => openProject(button.dataset.open));
});
modalClose.addEventListener("click", closeProject);
modal.addEventListener("click", event => {
  if (event.target === modal) closeProject();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeProject();
});

// Copy email
const copyButton = document.getElementById("copyEmail");
const copyLabel = document.getElementById("copyLabel");
const toast = document.getElementById("toast");
let toastTimer;
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CONFIG.email);
    copyLabel.textContent = "Email berhasil disalin!";
    toast.textContent = "Alamat email berhasil disalin";
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      copyLabel.textContent = "Salin alamat email";
    }, 2200);
  } catch (error) {
    copyLabel.textContent = CONFIG.email;
    toast.textContent = "Email: " + CONFIG.email;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
  }
});

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}
