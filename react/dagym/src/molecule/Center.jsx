import { useState } from "react";
import Address from "../atom/Address";
import Category from "../atom/Category";
import Gpa from "../atom/Gpa";
import Membership from "../atom/Membership";
import Name from "../atom/Name";
import Picture from "../atom/Picture";
import { data } from "../dagym";
import RightIcon from "../atom/RightIcon";
import Price from "../atom/Price";
import ProductType from "../atom/ProductType";

const Center = () => {
  return (
    <div className="flex">
      <Picture></Picture>
      <div className="pl-3 ">
        <Category></Category>
        <Name></Name>
        <Address></Address>
        <Gpa score="5.0" comments="37"></Gpa>
        <Membership></Membership>
      </div>
      <div>
        <RightIcon />
        <div className="flex">
          <Price price="39,000원~" />
        </div>
      </div>
    </div>
  );
};

export default Center;
