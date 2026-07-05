import "@testing-library/jest-dom";

import React from "react";

jest.mock("next/link", () => {
  type Props = { children?: React.ReactNode; href?: string };

  const MockLink: React.FC<Props> = ({ children, href }) =>
    React.createElement("a", { href }, children);

  MockLink.displayName = "NextLink";

  return MockLink;
});
