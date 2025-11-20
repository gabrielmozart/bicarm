import { useState } from "react";
import { Mail, MessageSquare, User, Send, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de envio
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contato" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full mb-6">
            <Mail className="size-5 text-blue-600" />
            <span className="text-blue-900">Entre em Contato</span>
          </div>
          
          <h2 className="text-slate-900 mb-4 sm:mb-6">
            Interessado no Projeto?
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Entre em contato para saber mais sobre o BiCAR-M, possibilidades de colaboração ou parcerias de pesquisa
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-lg">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm text-slate-700 mb-2">
                  Nome completo
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-slate-400" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Seu nome"
                    className="pl-11 h-12"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm text-slate-700 mb-2">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-slate-400" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    className="pl-11 h-12"
                  />
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm text-slate-700 mb-2">
                  Mensagem
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 size-5 text-slate-400" />
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Conte-nos sobre seu interesse no projeto..."
                    className="pl-11 min-h-[150px] resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
              >
                <Send className="mr-2 size-5" />
                Enviar Mensagem
              </Button>
            </form>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="size-8 text-emerald-600" />
              </div>
              <h3 className="text-slate-900 mb-2">
                Mensagem Enviada!
              </h3>
              <p className="text-slate-600">
                Obrigado pelo seu interesse. Entraremos em contato em breve.
              </p>
            </div>
          )}
        </div>

        {/* Contact Info */}
        <div className="mt-12 grid sm:grid-cols-3 gap-6">
          <div className="text-center p-6 rounded-xl bg-slate-50 border border-slate-200">
            <Mail className="size-6 text-blue-600 mx-auto mb-3" />
            <div className="text-sm text-slate-500 mb-1">E-mail</div>
            <div className="text-slate-900">eloquimicojr@gmail.com</div>
          </div>
          
          <div className="text-center p-6 rounded-xl bg-slate-50 border border-slate-200">
            <MessageSquare className="size-6 text-blue-600 mx-auto mb-3" />
            <div className="text-sm text-slate-500 mb-1">Telefone</div>
            <div className="text-slate-900">+55 (85) 99718-5488</div>
          </div>
          
          <div className="text-center p-6 rounded-xl bg-slate-50 border border-slate-200">
            <User className="size-6 text-blue-600 mx-auto mb-3" />
            <div className="text-sm text-slate-500 mb-1">Localização</div>
            <div className="text-slate-900">Ceará, Brasil</div>
          </div>
        </div>
      </div>
    </section>
  );
}
