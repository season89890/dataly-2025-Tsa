import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FiInstagram } from "react-icons/fi";
import { FaTwitter } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { FaDribbble } from "react-icons/fa6";
const Footer = () => {
  return (
    <div className="bg-black p-4 flex flex-col md:flex-row justify-between">
      <div className="mb-15 ">
        <h1 className="text-green-500 text-4xl font-bold mb-15 mt-15">
          DATALY.
        </h1>
        <p className="text-white">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. <br /> Id
          odit ullam iste repellat consequatur libero reiciendis, blanditiis
          accusantium.
        </p>
        <div className="text-white flex flex-row gap-10 my-8 text-4xl">
          <FaFacebook />
          <FiInstagram />
          <FaTwitter />
          <FaGithub />
          <FaDribbble />
        </div>
      </div>
      <div className="flex flex-row justify-between md:w-[800px]">
        <div>
          <h3 className="text-gray-500 mb-3 font-bold">Solution</h3>
          <ul className="text-white ">
            <li className="mb-3">Analytics</li>
            <li className="mb-3">Marketing</li>
            <li className="mb-3">Commerce</li>
            <li className="mb-3">Insights</li>
          </ul>
        </div>
        <div>
          <h3 className="text-gray-500 mb-3 font-bold">Supports</h3>
          <ul className="text-white">
            <li className="mb-3">Pricing</li>
            <li className="mb-3">Documentaion</li>
            <li className="mb-3">Guides</li>
            <li className="mb-3">API status</li>
          </ul>
        </div>
        <div>
          <h3 className="text-gray-500 mb-3 font-bold">Company</h3>
          <ul className="text-white">
            <li className="mb-3">About</li>
            <li className="mb-3">Blog</li>
            <li className="mb-3">Jobs</li>
            <li className="mb-3">Press</li>
            <li className="mb-3">Careers</li>
          </ul>
        </div>
        <div>
          <h3 className="text-gray-500 mb-3 font-bold">Legal</h3>
          <ul className="text-white">
            <li className="mb-3">Claim</li>
            <li className="mb-3">Policy</li>
            <li className="mb-3">Terms</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
