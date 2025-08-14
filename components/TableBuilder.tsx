import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Image from "next/image";
import { formatTimestamp } from "@/lib/helpers";
// import { MemberPaymentTableData, MemberCreditInfoTableData, OtherInfoTableData, AdsInfoTableData } from '../lib/types';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "white",
    // color: "#828282",
    border: "none",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 16,
    border: 0,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(even)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

type CustomizedTablesProps = {
  [key: string]: any;
};

const adsTableStyle = {
  fontSize: "14px",
  color: "#999999",
  lineHeight: "19.12px",
  fontFamily: "semi",
};

const tableCellStyle = {
  maxWidth: "100px",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  "&:hover": {
    overflow: "hidden",
    whiteSpace: "nowrap",
  },
};
const tableCellStyleTwo = {
  // maxWidth: '250px',
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  "&:hover": {
    overflow: "hidden",
    whiteSpace: "nowrap",
  },
};

const adsTableCellStyle = {
  fontSize: "14px",
  color: "#292D32",
  lineHeight: "19.12px",
  fontFamily: "medium",
};

const tableHeadSx = {
  color: "#828282",
  fontWeight: "bold",
  lineHeight: "15.62px",
  fontSize: "12px",
  fontFamily: "book",
  whiteSpace: "nowrap", // Matches Tailwind's `whitespace-nowrap`
  width: "auto", // Matches Tailwind's `w-auto`
};

// font-400 borde  w-[90px] text-start font-pushpennyBook

export default function CustomizedTables(props: CustomizedTablesProps) {
  return (
    <TableContainer sx={{ border: "" }}>
      <Table
        sx={{ maxWidth: "100%", border: "none", minWidth: "100%" }}
        aria-label="customized table"
      >
        {props.tableType === "agents" && (
          <>
            <TableHead>
              <TableRow>
                <StyledTableCell sx={tableHeadSx}>AGENT ID</StyledTableCell>
                <StyledTableCell sx={tableHeadSx} align="left">
                  USERNAME
                </StyledTableCell>
                <StyledTableCell sx={tableHeadSx} align="left">
                  TYPE
                </StyledTableCell>
                <StyledTableCell sx={tableHeadSx} align="left">
                  NAME F/L
                </StyledTableCell>
                <StyledTableCell sx={tableHeadSx} align="left">
                  PHONE NUMBER
                </StyledTableCell>
                <StyledTableCell sx={tableHeadSx} align="left">
                  STATUS
                </StyledTableCell>
                <StyledTableCell sx={tableHeadSx} align="left">
                  CREATED ON
                </StyledTableCell>
                <StyledTableCell sx={tableHeadSx} align="left">
                  LAST LOGIN
                </StyledTableCell>
                <StyledTableCell sx={tableHeadSx} align="left">
                  STATE/LGA
                </StyledTableCell>
                <StyledTableCell sx={tableHeadSx} align="left">
                  ACTION
                </StyledTableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {props.data.length > 0 &&
                props.data.map((agent: any) => (
                  <StyledTableRow>
                    <StyledTableCell align="left">
                      <h2 className="truncate w-[60px]">
                        {agent.agentIdentifier}
                      </h2>
                    </StyledTableCell>
                    <StyledTableCell align="left">
                      <h2 className="truncate w-[70px]">{agent.userName}</h2>
                    </StyledTableCell>
                    <StyledTableCell align="left">
                      {agent.agentType}
                    </StyledTableCell>
                    <StyledTableCell
                      sx={[{ display: "flex", alignItems: "center" }]}
                      className="flex gap-[10px]"
                      component="th"
                      scope="row"
                    >
                      <div className="group w-[80px] borde overflow-hidden">
                        <h2 className="truncate w-full whitespace-nowrap group-hover:overflow-visible">
                          {`${agent.firstName} ${agent.lastName}`}
                        </h2>
                      </div>
                    </StyledTableCell>
                    <StyledTableCell align="left">
                      <h2 className="truncate w-[90px]">{agent.phoneNumber}</h2>
                    </StyledTableCell>
                    <StyledTableCell align="left">
                      {agent.status}
                    </StyledTableCell>
                    <StyledTableCell align="left">
                      <h2 className="truncate w-[90px]">{agent.dateCreated}</h2>
                    </StyledTableCell>
                    <StyledTableCell align="left">
                      <h2 className="truncate w-[90px]">
                        {agent.lastLoginDate}
                      </h2>
                    </StyledTableCell>
                    <StyledTableCell align="left">{`${agent.state} | ${agent.lga}`}</StyledTableCell>
                    <StyledTableCell
                      sx={[{ display: "flex", alignItems: "start" }]}
                      className={`gap-[5px]`}
                    >
                      <button
                        className={`h-[37px] w-[77px] text-white bg-[#25AAE1] text-[#22C86A]" flex justify-center items-center rounded-[10px]`}
                      >
                        Edit
                      </button>
                      <button
                        className={`h-[37px] w-[77px] text-white bg-[#25AAE1] text-[#22C86A]" flex justify-center items-center rounded-[10px]`}
                      >
                        View
                      </button>
                    </StyledTableCell>
                  </StyledTableRow>
                ))}
            </TableBody>
          </>
        )}
      </Table>
    </TableContainer>
  );
}
