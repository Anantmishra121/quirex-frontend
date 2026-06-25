import React from 'react';

const testimonials = [
  {
    name: 'Vishal',
    role: 'SELLING AGENT',
    photo: 'img/profile photo2.jpg',
    text: 'I was amazed by how easy it was to find the perfect property on this website. The interface is clean, the listings are detailed, and the support team was incredibly helpful.'
  },
  {
    name: 'Shubham',
    role: 'SELLING AGENT',
    photo: 'img/profile photo5.jpg',
    text: 'This real estate website made my home search smooth and stress-free. I loved the advanced filters and virtual tour feature because it saved me so much time.'
  },
  {
    name: 'Ankit',
    role: 'SELLING AGENT',
    photo: 'img/profile photo4.jpg',
    text: 'As a first-time buyer, I found everything I needed in one place. The website is user-friendly, and the property details were accurate and up to date.'
  }
];

const Testimonial = () => {
  return (
    <section className="bg-gradient-to-r from-slate-50 to-slate-100 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-bold text-[#1e3a5f]">What Our Clients Say</h2>
          <p className="mx-auto max-w-2xl text-base text-slate-500">
            Discover why thousands of clients trust us with their real estate needs.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-lg">
              <p className="flex-1 text-sm leading-7 text-slate-600">"{testimonial.text}"</p>
              <div className="my-4 text-center text-lg text-yellow-500">★★★★★</div>
              <div className="flex items-center border-t border-slate-100 pt-4">
                <img src={testimonial.photo} className="mr-3 h-14 w-14 rounded-full border-2 border-[#1e3a5f] object-cover" alt={testimonial.name} />
                <div>
                  <b className="text-slate-900">{testimonial.name}</b><br />
                  <small className="font-semibold text-[#1e3a5f]">{testimonial.role}</small>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
