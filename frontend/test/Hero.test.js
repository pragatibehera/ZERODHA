import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Hero from "../landing_page/home/Hero";

//Test suite
describe("Hero Component", () => {
  test("renders hero image", () => {
    render(<Hero></Hero>);
    const heroImage = screen.getByAltText("Hero Image");
    expect(heroImages).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "media/images/homeHero.png");
  });
  test("renders signup button", () => {
    render(<Hero></Hero>);
    const signupButton = screen.getByRole("button", { name: "/signup now/i" });
    expect(signupButton).toBeInTheDocument();
    expect(signupButton).toHaveClass("btn-primary");
  });
});
