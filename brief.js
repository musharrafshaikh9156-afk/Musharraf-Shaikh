document.addEventListener("DOMContentLoaded", () => {
  const RECIPIENT_EMAIL = "musharrafshaikh9156@gmail.com"; // Replace with your real Gmail
  const form = document.getElementById("clientBriefForm");
  const submitBtn = document.getElementById("submitBriefBtn");
  const copyBtn = document.getElementById("copyBriefBtn");
  const statusEl = document.getElementById("briefStatus");
  const recipientDisplay = document.getElementById("recipientDisplay");

  if (recipientDisplay) {
    recipientDisplay.textContent = RECIPIENT_EMAIL;
  }

  const getValues = () => ({
    name: document.getElementById("clientName").value.trim(),
    email: document.getElementById("clientEmail").value.trim(),
    projectType: document.getElementById("projectType").value.trim(),
    timeline: document.getElementById("timeline").value.trim() || "Not specified",
    points: document.getElementById("clientPoints").value.trim()
  });

  const buildMailBody = (data) => [
    `Hi Musharraf,`,
    ``,
    `Project Focus: ${data.projectType}`,
    `Target Timeline: ${data.timeline}`,
    `From: ${data.name} (${data.email})`,
    ``,
    `Project Points & Notes:`,
    data.points
  ].join("\n");

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      statusEl.textContent = "Sending your points...";
      submitBtn.disabled = true;

      const formData = new FormData(form);
      // Sets Reply-To so hitting Reply in Gmail goes straight to the client
      formData.append("replyto", getValues().email);

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });
        const result = await response.json();

        if (result.success) {
          statusEl.textContent = "Sent! Your points are in Musharraf's inbox.";
          form.reset();
        } else {
          statusEl.textContent = "Could not send right now. Please try direct email.";
        }
      } catch {
        statusEl.textContent = "Network error. Please copy the text or use direct email.";
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const data = getValues();
      if (!data.points && !data.name) {
        statusEl.textContent = "Add a few points first to copy.";
        return;
      }
      try {
        await navigator.clipboard.writeText(buildMailBody(data));
        statusEl.textContent = "Copied mail summary to clipboard.";
      } catch {
        statusEl.textContent = "Could not copy automatically—select and copy from the box.";
      }
    });
  }
});