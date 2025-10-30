import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useEffect } from 'react';
import axios from 'axios';
import { fetchResults } from '../api/api';
import { useState } from 'react';
import moment from 'moment/moment';
import { useNavigate } from 'react-router-dom';
import { useStore } from 'react-redux';

const rows = [
    { name: "x", win: "Yes" },
    { name: "o", win: "Yes" },
    { name: "o", win: "No" },
    { name: "x", win: "Yes" },
    { name: "o", win: "Yes" },
    { name: "x", win: "No" }
];

export default function LeaderBoard() {
    let store=useStore()
    const [resultState, setresultState] = useState([])
    const navigate =useNavigate()
    const wholeData = async () => {

        let result = await fetchResults()
        setresultState(result.data)
    }
    console.log(store.getState(),"store")

    useEffect(() => {
        wholeData()
    }, [])

    console.log(resultState, "resultState")
    return (
        <div>
            <h1>Winners</h1>
            <TableContainer component={Paper} >
                <Table sx={{ minWidth: 650, color: "white" }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell align="right">Win</TableCell>
                            <TableCell align="right">Date</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody >
                        {resultState?.results?.length>0? resultState?.results?.map((row) => (
                            <TableRow
                                key={row.name}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                            >
                                <TableCell component="th" scope="row">
                                    {row.winner}
                                </TableCell>
                                <TableCell align="right">{row.winner}</TableCell>
                                <TableCell align="right">{moment(row.createdAt).format("DD-MM-YYYY HH:mm")}</TableCell>
                            </TableRow>
                        )): <TableRow> <TableCell sx={{textAlign:"center"}} colSpan={3}>No Data Found</TableCell></TableRow>}
                    </TableBody>
                </Table>
            </TableContainer>

            <button className="reset-btn  " style={{ marginLeft: "20px" }} onClick={() => { navigate("/") }}>
                Game
            </button>
        </div>
    );
}