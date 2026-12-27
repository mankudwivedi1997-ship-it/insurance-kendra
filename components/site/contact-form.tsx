import { insuranceServices } from "@/content/site";

export function ContactForm() {
  return (
    <form className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-blue-950/5">
      <div className="rounded-md bg-blue-50 p-4">
        <h2 className="text-lg font-semibold text-slate-950">Tell us what you need help with</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          We will use your details only to respond to your insurance guidance request.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Name
          <input placeholder="Your full name" className="min-h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100" />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Mobile
          <input placeholder="+91 mobile number" className="min-h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Email
          <input placeholder="name@example.com" className="min-h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100" />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Insurance Type
          <select className="min-h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100">
            {insuranceServices.map((service) => (
              <option key={service.title}>{service.title}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-slate-700">
        Message
        <textarea placeholder="Tell us your age, city, insurance type and what you want to compare." className="min-h-32 rounded-md border border-slate-300 px-3 py-3 outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100" />
      </label>
      <button className="min-h-11 rounded-md bg-brand-blue px-5 text-sm font-semibold text-white hover:bg-blue-800">
        Request Free Call Back
      </button>
      <p className="text-center text-xs leading-5 text-slate-500">
        By submitting, you agree to be contacted for insurance guidance and comparison assistance.
      </p>
    </form>
  );
}
