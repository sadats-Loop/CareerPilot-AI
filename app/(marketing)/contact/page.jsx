import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-gray-950">Contact</h1>
      <div className="mt-8 space-y-5">
        <Input label="Name" placeholder="Your name" />
        <Input label="Email" type="email" placeholder="you@example.com" />
        <Button>Send Message</Button>
      </div>
    </section>
  );
}