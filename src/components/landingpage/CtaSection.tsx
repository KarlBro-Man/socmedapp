import React from "react";
import { H2 } from "../ui/Typography";
import { Button } from "../ui/button";

const CtaSection = () => {
  return (
    <section
      className="flex flex-col mt-20 p-15 w-full 
  bg-gradient-to-r from-blue-500 via-indigo-600 to-amber-500
  text-white items-center text-center rounded-2xl shadow-xl"
    >
      <H2 className="text-4xl mb-4">Call to Action</H2>
      <p className="max-w-2xl text-lg">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Numquam est
        illum ex nesciunt deleniti. Voluptates possimus, accusamus perspiciatis
        dolorum suscipit vel excepturi quae. Veritatis molestias non ad ipsam
        consequuntur dolor.
      </p>
      <Button size="lg" variant="secondary" className="mt-6 font-semibold">
        CTA
      </Button>
    </section>
  );
};

export default CtaSection;
