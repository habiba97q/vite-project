import React, { useState } from "react";
import Button from "./Button";

const Asked = () => {
  const [active, setActive] = useState(1);

  return (

    <div className="container mx-auto px-4 py-12">
    <div className="grid grid-cols-3 ">
      
      <div className="mb-10">
        <p className="text-4xl font-medium leading-tight">
          Frequently <br /> asked questions
        </p>
        <Button className="text-[#2405f2] border-none !px-0 text-left mt-3">
          Contact us for more info
        </Button>
      </div>

     
      <section className=" col-span-2 ">
       
        <div
          className="border-b border-gray-200 pb-6 cursor-pointer"
          onClick={() => setActive(active === 1 ? null : 1)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-indigo-600 font-semibold">01</span>
              <span className="font-medium text-gray-800">
                How much time does it take?
              </span>
            </div>
            <span className="text-gray-500 text-xl">
              {active === 1 ? "×" : "+"}
            </span>
          </div>

          {active === 1 && (
            <p className="mt-2 text-gray-500 pl-8 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          )}
        </div>

       
        <div
          className="border-b border-gray-200 py-6 cursor-pointer"
          onClick={() => setActive(active === 2 ? null : 2)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-indigo-600 font-semibold">02</span>
              <span className="font-medium text-gray-800">
                What is your class naming convention?
              </span>
            </div>
            <span className="text-gray-500 text-xl">
              {active === 2 ? "×" : "+"}
            </span>
          </div>

          {active === 2 && (
            <p className="mt-2 text-gray-500 pl-8 text-sm">
              We follow a BEM-based structure for maintainability and consistency across components.
            </p>
          )}
        </div>

       
        <div
          className="border-b border-gray-200 py-6 cursor-pointer"
          onClick={() => setActive(active === 3 ? null : 3)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-indigo-600 font-semibold">03</span>
              <span className="font-medium text-gray-800">
                How do you communicate?
              </span>
            </div>
            <span className="text-gray-500 text-xl">
              {active === 3 ? "×" : "+"}
            </span>
          </div>

          {active === 3 && (
            <p className="mt-2 text-gray-500 pl-8 text-sm">
              We communicate via Slack, Email, and Zoom depending on project needs.
            </p>
          )}
        </div>

      
        <div
          className="border-b border-gray-200 py-6 cursor-pointer"
          onClick={() => setActive(active === 4 ? null : 4)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-indigo-600 font-semibold">04</span>
              <span className="font-medium text-gray-800">
                I have a bigger project. Can you handle it?
              </span>
            </div>
            <span className="text-gray-500 text-xl">
              {active === 4 ? "×" : "+"}
            </span>
          </div>

          {active === 4 && (
            <p className="mt-2 text-gray-500 pl-8 text-sm">
              Absolutely. We’ve handled both small-scale and enterprise-level projects successfully.
            </p>
          )}
        </div>


        <div
          className="border-b border-gray-200 py-6 cursor-pointer"
          onClick={() => setActive(active === 5 ? null : 5)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-indigo-600 font-semibold">05</span>
              <span className="font-medium text-gray-800">
                I have a bigger project. Can you handle it?
              </span>
            </div>
            <span className="text-gray-500 text-xl">
              {active === 5 ? "×" : "+"}
            </span>
          </div>

          {active === 5 && (
            <p className="mt-2 text-gray-500 pl-8 text-sm">
              Absolutely. We’ve handled both small-scale and enterprise-level projects successfully.
            </p>
          )}
        </div>
      </section>
    </div>

    </div>
  );
};

export default Asked;
