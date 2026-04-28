import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { useAppGlobal } from "../context/ThemeLanguageContext";

const Contact = () => {
  const { t } = useAppGlobal();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle, sending, success, error

  const BOT_TOKEN = "8203768899:AAHfc9Gz4f_mLIbVM1rpc2d-dlja305Vh1w";
  const CHAT_ID = "7188087455";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const timeString = new Date().toLocaleString("uz-UZ", {
      timeZone: "Asia/Tashkent",
    });

    const text = `
<b>New Portfolio Message</b>
<b>Vaqti:</b> ${timeString}
<b>Name:</b> ${formData.name}
<b>Email:</b> ${formData.email}
<b>Message:</b> ${formData.message}
    `;

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: text,
            parse_mode: "HTML",
          }),
        },
      );

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="py-32 px-6 md:px-20 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
        <div className="md:w-1/2">
          <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
            {t('contact', 'get_in_touch')}
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-textPrimary tracking-tighter leading-tight mb-8">
            {t('contact', 'title1')} <br /> <span className="text-outline">{t('contact', 'title2')}</span>
          </h2>
          <p className="text-muted text-lg max-w-md leading-relaxed mb-12">
            {t('contact', 'description')}
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full border border-[var(--color-border)] flex items-center justify-center group-hover:border-accent transition-colors">
                <Send size={20} className="text-accent" />
              </div>
              <span className="text-textPrimary font-medium">
                bexruz@devsync.portfolio
              </span>
            </div>
          </div>
        </div>

        <div className="md:w-1/2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass p-8 md:p-12 rounded-3xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-muted mb-2">
                  {t('contact', 'name')}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-[var(--color-glass-bg)] border border-[var(--color-border)] rounded-xl px-6 py-4 text-textPrimary focus:outline-none focus:border-accent transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-muted mb-2">
                  {t('contact', 'email')}
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-[var(--color-glass-bg)] border border-[var(--color-border)] rounded-xl px-6 py-4 text-textPrimary focus:outline-none focus:border-accent transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-muted mb-2">
                  {t('contact', 'message')}
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-[var(--color-glass-bg)] border border-[var(--color-border)] rounded-xl px-6 py-4 text-textPrimary focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder="..."
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={status === "sending"}
                className="w-full bg-accent text-[var(--color-card)] font-black py-5 rounded-xl uppercase tracking-widest flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {status === "sending" ? t('contact', 'sending') : t('contact', 'send')}
                <Send size={18} />
              </motion.button>

              {status === "success" && (
                <div className="flex items-center gap-3 text-accent justify-center bg-accent/10 py-4 rounded-xl">
                  <CheckCircle size={20} />
                  <span className="font-bold text-sm">{t('contact', 'success')}</span>
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center gap-3 text-red-500 justify-center bg-red-500/10 py-4 rounded-xl">
                  <AlertCircle size={20} />
                  <span className="font-bold text-sm">{t('contact', 'error')}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
