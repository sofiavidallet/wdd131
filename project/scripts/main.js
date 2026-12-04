const treatments = [
    {
        id: "deep-cleansing",
        name: "Deep Cleansing Facial",
        duration: "60 min",
        price: "ARS $28,000",
        skinTypes: ["combination", "oily"],
        featured: true,
        actives: "Enzymatic peeling, gentle extractions, calming aloe mask",
        description: "Thorough pore purification designed to remove buildup, rebalance surface texture, and restore a fresh finish.",
        image: "images/treatment-cleansing.webp",
        alt: "Cosmetologist performing a deep cleansing facial protocol"
    },
    {
        id: "hyaluronic-hydration",
        name: "Hyaluronic Hydration Protocol",
        duration: "50 min",
        price: "ARS $26,000",
        skinTypes: ["dry", "sensitive"],
        featured: true,
        actives: "Low-molecular hyaluronic acid, niacinamide, ceramide veil",
        description: "Replenishes moisture levels in dehydrated skin while reinforcing softness, elasticity, and daily comfort.",
        image: "images/treatment-hydration.webp",
        alt: "Hydrating facial serum being applied during a studio session"
    },
    {
        id: "dermaplaning-glow",
        name: "Dermaplaning & Glow",
        duration: "45 min",
        price: "ARS $29,000",
        skinTypes: ["dry", "combination"],
        featured: true,
        actives: "Precision physical exfoliation, antioxidant serum, SPF finish",
        description: "Smooths dull surface cells and fine peach fuzz for brighter tone and effortless skincare absorption.",
        image: "images/treatment-dermaplaning.webp",
        alt: "Precision dermaplaning facial treatment for smooth glowing skin"
    },
    {
        id: "gentle-mandelic-peel",
        name: "Gentle Mandelic Peel",
        duration: "45 min",
        price: "ARS $30,000",
        skinTypes: ["oily", "combination"],
        featured: false,
        actives: "Mandelic acid, lactobionic acid, post-peel recovery emulsion",
        description: "Controlled chemical renewal that softens uneven texture and post-blemish marks with minimal downtime.",
        image: "images/treatment-peel.webp",
        alt: "Chemical exfoliation facial treatment applied with a fan brush"
    },
    {
        id: "sebum-purifying",
        name: "Sebum Control & Purifying Care",
        duration: "55 min",
        price: "ARS $27,000",
        skinTypes: ["oily"],
        featured: false,
        actives: "Salicylic toner, kaolin clay mask, oil-free hydration gel",
        description: "Targets excess shine and congested T-zones without stripping the skin's protective lipid barrier.",
        image: "images/treatment-purifying.webp",
        alt: "Purifying clay mask applied to balance oily skin"
    },
    {
        id: "soothing-barrier",
        name: "Soothing Barrier Repair",
        duration: "50 min",
        price: "ARS $26,500",
        skinTypes: ["sensitive", "dry"],
        featured: false,
        actives: "Centella asiatica, panthenol, thermal recovery compress",
        description: "Calms visible redness and tightness caused by climate changes, over-exfoliation, or reactive skin.",
        image: "images/treatment-soothing.webp",
        alt: "Relaxing barrier-repair facial compress for sensitive skin"
    }
];

const STORAGE_KEYS = {
    savedTreatments: "svss_saved_treatments",
    skinType: "svss_skin_type",
    consultations: "svss_consultation_count"
};

function initNavigation() {
    const toggleBtn = document.querySelector("#menu-toggle");
    const nav = document.querySelector("#primary-nav");

    if (!toggleBtn || !nav) {
        return;
    }

    toggleBtn.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        toggleBtn.setAttribute("aria-expanded", `${isOpen}`);
        toggleBtn.textContent = isOpen ? `✕` : `☰`;
    });
}

function initFooter() {
    const yearSpan = document.querySelector("#currentyear");
    const modifiedPara = document.querySelector("#lastModified");

    if (yearSpan) {
        yearSpan.textContent = `${new Date().getFullYear()}`;
    }

    if (modifiedPara) {
        modifiedPara.textContent = `Last Modification: ${document.lastModified}`;
    }
}

function getSavedTreatments() {
    const stored = localStorage.getItem(STORAGE_KEYS.savedTreatments);
    return stored ? JSON.parse(stored) : [];
}

function saveTreatmentsList(ids) {
    localStorage.setItem(STORAGE_KEYS.savedTreatments, JSON.stringify(ids));
}

function toggleSavedTreatment(treatmentId) {
    const saved = getSavedTreatments();
    const updated = saved.includes(treatmentId)
        ? saved.filter(id => id !== treatmentId)
        : [...saved, treatmentId];

    saveTreatmentsList(updated);
    return updated;
}

function formatSkinLabels(skinTypes) {
    return skinTypes
        .map(type => `${type.charAt(0).toUpperCase()}${type.slice(1)}`)
        .join(`, `);
}

function createTreatmentCard(treatment, savedIds, showSaveButton) {
    const isSaved = savedIds.includes(treatment.id);
    const skinLabels = formatSkinLabels(treatment.skinTypes);
    const actionControl = showSaveButton
        ? `<button type="button" class="btn btn-outline save-btn ${isSaved ? `saved` : ``}" data-id="${treatment.id}">${isSaved ? `Saved ✓` : `Save to Routine`}</button>`
        : `<a href="treatments.html" class="btn btn-outline save-btn">View Details</a>`;

    return `
        <article class="card">
            <img src="${treatment.image}" alt="${treatment.alt}" width="600" height="400" loading="lazy" class="card-img">
            <div class="card-body">
                <div class="card-meta">
                    <span class="badge">${treatment.duration}</span>
                    <span class="badge">${skinLabels}</span>
                </div>
                <h3>${treatment.name}</h3>
                <p>${treatment.description}</p>
                <p class="card-actives"><strong>Key Actives:</strong> ${treatment.actives}</p>
                <div class="card-footer">
                    <span class="card-price">${treatment.price}</span>
                    ${actionControl}
                </div>
            </div>
        </article>
    `;
}

function renderFeaturedTreatments() {
    const container = document.querySelector("#featured-treatments");
    if (!container) {
        return;
    }

    const featured = treatments.filter(item => item.featured);
    const savedIds = getSavedTreatments();
    container.innerHTML = featured
        .map(item => createTreatmentCard(item, savedIds, false))
        .join(``);
}

function getSkinAdvice(skinType) {
    if (skinType === "dry") {
        return {
            title: `Dry Skin Daily Care`,
            steps: [
                `Morning: Rinse with lukewarm water, apply hyaluronic acid on damp skin, seal with a ceramide cream and SPF 50.`,
                `Evening: Use a creamy non-foaming cleanser followed by a nourishing barrier balm.`,
                `Studio Match: Hyaluronic Hydration Protocol or Soothing Barrier Repair.`
            ],
            note: `Avoid harsh foaming cleansers and limit chemical exfoliation to once every 10–14 days.`
        };
    } else if (skinType === "oily") {
        return {
            title: `Oily Skin Daily Care`,
            steps: [
                `Morning: Cleanse with a gentle gel wash, layer niacinamide serum, and finish with a lightweight matte SPF 50.`,
                `Evening: Double cleanse to remove sunscreen and excess sebum, then apply an oil-free gel moisturizer.`,
                `Studio Match: Sebum Control & Purifying Care or Gentle Mandelic Peel.`
            ],
            note: `Skipping moisturizer can trigger rebound oiliness—choose lightweight humectants instead.`
        };
    } else if (skinType === "sensitive") {
        return {
            title: `Sensitive Skin Daily Care`,
            steps: [
                `Morning: Fragrance-free gentle cleanser, panthenol or centella serum, and mineral or high-tolerance SPF 50.`,
                `Evening: Minimalist cleansing followed by a soothing barrier-repair emulsion.`,
                `Studio Match: Soothing Barrier Repair or Hyaluronic Hydration Protocol.`
            ],
            note: `Introduce one new product at a time and pause strong acids whenever tightness appears.`
        };
    } else {
        return {
            title: `Combination Skin Daily Care`,
            steps: [
                `Morning: Balanced foaming cleanser, hydrating toner across cheeks, lightweight moisturizer, and SPF 50.`,
                `Evening: Cleanse thoroughly and alternate gentle mandelic exfoliation with barrier hydration nights.`,
                `Studio Match: Deep Cleansing Facial or Dermaplaning & Glow.`
            ],
            note: `You can apply clay masks only on the T-zone while keeping cheeks deeply hydrated.`
        };
    }
}

function initSkinGuide() {
    const buttons = document.querySelectorAll(".skin-btn");
    const output = document.querySelector("#skin-advice-card");

    if (!buttons.length || !output) {
        return;
    }

    function renderAdvice(skinType) {
        const advice = getSkinAdvice(skinType);
        const listItems = advice.steps.map(step => `<li>${step}</li>`).join(``);

        output.innerHTML = `
            <h3>${advice.title}</h3>
            <ul>${listItems}</ul>
            <p class="guide-note"><strong>Cosmetologist Tip:</strong> ${advice.note}</p>
        `;

        buttons.forEach(btn => {
            const isActive = btn.dataset.skin === skinType;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", `${isActive}`);
        });

        localStorage.setItem(STORAGE_KEYS.skinType, skinType);
    }

    const savedSkin = localStorage.getItem(STORAGE_KEYS.skinType) || `combination`;
    renderAdvice(savedSkin);

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            renderAdvice(btn.dataset.skin);
        });
    });
}

function initTreatmentsPage() {
    const grid = document.querySelector("#treatments-grid");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const savedCountEl = document.querySelector("#saved-count");
    const clearBtn = document.querySelector("#clear-saved");

    if (!grid) {
        return;
    }

    let currentFilter = `all`;

    function updateSavedSummary(savedIds) {
        if (savedCountEl) {
            const label = savedIds.length === 1 ? `treatment` : `treatments`;
            savedCountEl.textContent = `${savedIds.length} ${label} saved to your personal routine`;
        }
    }

    function renderGrid() {
        const savedIds = getSavedTreatments();
        updateSavedSummary(savedIds);

        let filtered = treatments;
        if (currentFilter === `saved`) {
            filtered = treatments.filter(item => savedIds.includes(item.id));
        } else if (currentFilter !== `all`) {
            filtered = treatments.filter(item => item.skinTypes.includes(currentFilter));
        }

        if (filtered.length === 0) {
            grid.innerHTML = `<p class="empty-message">No saved treatments yet. Click "Save to Routine" on any facial to build your wishlist.</p>`;
            return;
        }

        grid.innerHTML = filtered
            .map(item => createTreatmentCard(item, savedIds, true))
            .join(``);
    }

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            currentFilter = btn.dataset.filter;
            filterButtons.forEach(item => {
                item.classList.toggle("active", item === btn);
            });
            renderGrid();
        });
    });

    grid.addEventListener("click", event => {
        const saveButton = event.target.closest(".save-btn");
        if (!saveButton) {
            return;
        }

        toggleSavedTreatment(saveButton.dataset.id);
        renderGrid();
    });

    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            saveTreatmentsList([]);
            renderGrid();
        });
    }

    renderGrid();
}

function initContactPage() {
    const form = document.querySelector("#consultation-form");
    const select = document.querySelector("#preferredTreatment");
    const confirmation = document.querySelector("#form-confirmation");

    if (!form || !select || !confirmation) {
        return;
    }

    treatments.forEach(item => {
        const option = document.createElement("option");
        option.value = item.id;
        option.textContent = `${item.name} (${item.duration})`;
        select.appendChild(option);
    });

    const dateInput = document.querySelector("#preferredDate");
    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.min = today;
    }

    form.addEventListener("submit", event => {
        event.preventDefault();

        const clientName = document.querySelector("#clientName").value.trim();
        const selectedTreatment = treatments.find(item => item.id === select.value);
        const treatmentTitle = selectedTreatment ? selectedTreatment.name : `Personalized Facial`;
        const skinTypeInput = form.querySelector(`input[name="skinType"]:checked`);
        const skinTypeValue = skinTypeInput ? skinTypeInput.value : `Combination`;
        const preferredDate = document.querySelector("#preferredDate").value;
        const selectedGoals = Array.from(form.querySelectorAll(`input[name="goals"]:checked`))
            .map(box => box.value);
        const goalsSummary = selectedGoals.length > 0 ? selectedGoals.join(`, `) : `General skin wellness`;

        const previousCount = Number(localStorage.getItem(STORAGE_KEYS.consultations)) || 0;
        const totalRequests = previousCount + 1;
        localStorage.setItem(STORAGE_KEYS.consultations, `${totalRequests}`);

        confirmation.innerHTML = `
            <h2>Consultation Request Received</h2>
            <p>Thank you, <strong>${clientName}</strong>. Your inquiry for <strong>${treatmentTitle}</strong> on <strong>${preferredDate}</strong> has been registered.</p>
            <p><strong>Skin Profile:</strong> ${skinTypeValue} | <strong>Focus Areas:</strong> ${goalsSummary}</p>
            <p><strong>Total Consultation Requests Submitted on This Device:</strong> ${totalRequests}</p>
        `;
        confirmation.classList.remove("hidden");
        confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
        form.reset();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initFooter();
    renderFeaturedTreatments();
    initSkinGuide();
    initTreatmentsPage();
    initContactPage();
});