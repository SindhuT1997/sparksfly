const Contact = () => {
  return (
    <section className="pt-20 px-6 md:px-20">
      <h2 className="text-3xl font-semibold text-green-800 mb-4">Contact Us</h2>
      <form className="max-w-xl space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-3 border rounded" />
        <input type="email" placeholder="Your Email" className="w-full p-3 border rounded" />
        <textarea placeholder="Your Message" rows="5" className="w-full p-3 border rounded"></textarea>
        <button type="submit" className="bg-green-700 text-white px-6 py-3 rounded hover:bg-green-800">
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
