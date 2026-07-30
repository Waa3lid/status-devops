const services = [
    { name: "Site web", status: "operational" },
    { name: "API publique", status: "operational" },
    { name: "Authentification", status: "degraded" },
    { name: "Stockage", status: "operational" }
];

const labels = {
    operational: "Opérationnel",
    degraded: "Dégradé",
    unavailable: "Indisponible"
};

const container = document.getElementById('services-container');

services.forEach(service => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `<span>${service.name}</span> <span class="${service.status}">${labels[service.status]}</span>`;
    container.appendChild(div);
});

document.getElementById('last-updated').innerText = "Dernière mise à jour : " + new Date().toLocaleString();
