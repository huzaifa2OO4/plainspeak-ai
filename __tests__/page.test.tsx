import { render, screen, fireEvent } from "@testing-library/react";
import Home from "../app/page";

describe("Home Component", () => {
  it("renders the main heading", () => {
    render(<Home />);
    expect(screen.getByText("PlainSpeak AI")).toBeInTheDocument();
  });

  it("shows an error if submitting empty text", () => {
    render(<Home />);
    fireEvent.click(screen.getByText("Simplify Document"));
    expect(
      screen.getByText("Please enter some text.")
    ).toBeInTheDocument();
  });

  it("updates text input correctly", () => {
    render(<Home />);

    const textarea = screen.getByLabelText(
      "Document Text"
    ) as HTMLTextAreaElement;

    fireEvent.change(textarea, {
      target: {
        value: "Legal jargon here",
      },
    });

    expect(textarea.value).toBe("Legal jargon here");
  });
});