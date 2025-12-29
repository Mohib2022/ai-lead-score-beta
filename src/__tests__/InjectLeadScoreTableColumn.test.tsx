import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render } from "@testing-library/react";
import InjectLeadScoreTableColumn from "../components/InjectLeadScoreTableColumn";

/* ------------------------------------------------------------------ */
/* Mocks */
/* ------------------------------------------------------------------ */

const renderMock = vi.fn();

vi.mock("react-dom/client", () => ({
  createRoot: vi.fn(() => ({
    render: renderMock,
  })),
}));

vi.mock("../components/ShowSingleLeadScore", () => ({
  default: () => <div data-testid="lead-score" />,
}));

vi.mock("../components/Alert/ErrorAlert", () => ({
  default: ({ apiKey }: { apiKey: string }) => (
    <div data-testid="error-alert">{apiKey}</div>
  ),
}));

vi.mock("../lib/utils", () => ({
  returnMaxUsedClass: (nodes: NodeListOf<Element>) =>
    nodes.length ? "common-class" : "",
}));

/* ------------------------------------------------------------------ */

const createTable = () => {
  document.body.innerHTML = `
    <table id="test-table">
      <thead>
        <tr>
          <th>Student</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>A</td></tr>
        <tr><td>B</td></tr>
      </tbody>
    </table>
  `;
};

beforeEach(() => {
  renderMock.mockClear();
  document.body.innerHTML = "";
});

afterEach(() => {
  vi.clearAllMocks();
});

describe("InjectLeadScoreTableColumn", () => {
  it("renders ErrorAlert when apiKey is invalid", () => {
    const { getByTestId } = render(
      <InjectLeadScoreTableColumn
        tableId="missing-table"
        studentIds={[]}
        headerName="Score"
        apiKey="invalid"
      />
    );

    expect(getByTestId("error-alert")).toBeInTheDocument();
  });

  it("injects header and body cells when apiKey is valid", () => {
    createTable();

    render(
      <InjectLeadScoreTableColumn
        tableId="test-table"
        studentIds={["s1", "s2"]}
        headerName="Score"
        apiKey="https://www.demoapi.com"
      />
    );

    const header = document.querySelector(
      "th.lead-score-header"
    ) as HTMLTableCellElement;

    expect(header).toBeTruthy();
    expect(header.textContent).toBe("Score");

    const cells = document.querySelectorAll("td.lead-score-cell");
    expect(cells.length).toBe(2);

    expect(renderMock).toHaveBeenCalledTimes(2);
  });

  it("uses headerInjectionIndex when provided", () => {
    createTable();

    render(
      <InjectLeadScoreTableColumn
        tableId="test-table"
        studentIds={["s1", "s2"]}
        headerName="Injected"
        headerInjectionIndex={0}
        apiKey="https://www.demoapi.com"
      />
    );

    const firstHeader = document.querySelector("thead tr")?.children[0];
    expect(firstHeader?.textContent).toBe("Injected");
  });

  it("does not inject duplicate headers or cells on re-render", () => {
    createTable();

    const { rerender } = render(
      <InjectLeadScoreTableColumn
        tableId="test-table"
        studentIds={["s1", "s2"]}
        headerName="Score"
        apiKey="https://www.demoapi.com"
      />
    );

    rerender(
      <InjectLeadScoreTableColumn
        tableId="test-table"
        studentIds={["s1", "s2"]}
        headerName="Score"
        apiKey="https://www.demoapi.com"
      />
    );

    expect(document.querySelectorAll("th.lead-score-header").length).toBe(1);

    expect(document.querySelectorAll("td.lead-score-cell").length).toBe(2);
  });

  it("safely exits when table does not exist", () => {
    expect(() =>
      render(
        <InjectLeadScoreTableColumn
          tableId="non-existing"
          studentIds={[]}
          headerName="Score"
          apiKey="https://www.demoapi.com"
        />
      )
    ).not.toThrow();
  });

  it("passes correct studentId per row to ShowSingleLeadScore", () => {
    createTable();

    render(
      <InjectLeadScoreTableColumn
        tableId="test-table"
        studentIds={["stu-1", "stu-2"]}
        headerName="Score"
        apiKey="https://www.demoapi.com"
      />
    );

    expect(renderMock).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        props: expect.objectContaining({
          studentId: "stu-1",
        }),
      })
    );

    expect(renderMock).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        props: expect.objectContaining({
          studentId: "stu-2",
        }),
      })
    );
  });
});

describe("InjectLeadScoreTableColumn - coverage for header/body guard", () => {
  it("exits early if headerRow is missing or bodyRows is empty", () => {
    // Case 1: headerRow missing
    document.body.innerHTML = `
      <table id="table1">
        <thead></thead>
        <tbody>
          <tr><td>1</td></tr>
        </tbody>
      </table>
    `;

    expect(() =>
      render(
        <InjectLeadScoreTableColumn
          tableId="table1"
          studentIds={["1"]}
          headerName="Score"
          apiKey="https://www.demoapi.com"
        />
      )
    ).not.toThrow();

    // Case 2: bodyRows empty
    document.body.innerHTML = `
      <table id="table2">
        <thead>
          <tr><th>Header</th></tr>
        </thead>
        <tbody></tbody>
      </table>
    `;

    expect(() =>
      render(
        <InjectLeadScoreTableColumn
          tableId="table2"
          studentIds={[]}
          headerName="Score"
          apiKey="https://www.demoapi.com"
        />
      )
    ).not.toThrow();
  });
});
