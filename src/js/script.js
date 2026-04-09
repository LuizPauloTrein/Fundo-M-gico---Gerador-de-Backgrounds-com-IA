document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector(".form-group");
    const input = document.getElementById("description");
    const htmlCode = document.getElementById("html-code");
    const cssCode = document.getElementById("css-code");
    const preview = document.querySelector(".preview-card");

    function setLoading(isLoading) {
        const btnSpan = document.querySelector(".btn-magic span");
        btnSpan.innerHTML = isLoading ? `Gerando Background...` : "Gerar Background Mágico";
    }

    form.addEventListener("submit", async function (e) {
        e.preventDefault();
        const description = input.value.trim();
        if (!description) {
            return;
        }
        setLoading(true);

        try {
            const response = await fetch("https://luiztrein.app.n8n.cloud/webhook/c248981d-d55b-482c-b3c4-39dcb112dd4b", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ description }),
            });

            const data = await response.json();

            htmlCode.textContent = data.code || "";
            cssCode.textContent = data.style || "";

            preview.style.display = "block";
            preview.innerHTML = data.code || "";

            let styleTag = document.getElementById("dynamic-style");
            if (styleTag) styleTag.remove();
            if (data.style) {
                styleTag = document.createElement("style");
                styleTag.id = "dynamic-style";
                styleTag.textContent = data.style;
                document.head.appendChild(styleTag);
            }
        } catch (err) {
            console.error("Erro ao gerar o fundo:", err);
            htmlCode.textContent = "Não consegui gerar o fundo. Tente novamente.";
            cssCode.textContent = "Não consegui gerar o fundo. Tente novamente.";
            preview.innerHTML = "";
        } finally {
            setLoading(false);
        }
    });
});
