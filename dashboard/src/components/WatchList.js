import React, { useState, useContext } from 'react';
import Tooltip from '@mui/material/Tooltip';
import Grow from '@mui/material/Grow';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import MoreHoriz from '@mui/icons-material/MoreHoriz';

import { watchlist } from '../data/data';
import GeneralContext from './GeneralContext';
import { DoughnutChart } from './DoughnutChart';

const WatchList = () => {
    const labels = watchlist.map((subArray) => subArray["name"]);
    const data = {
        labels,
        datasets: [
            {
                label: 'Price',
                data: watchlist.map((stock) => stock.price),
                backgroundColor: [
                    'rgba(255, 99, 132, 0.9)',
                    'rgba(54, 162, 235, 0.9)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(75, 192, 192, 0.9)',
                    'rgba(153, 102, 255, 0.9)',
                    'rgba(255, 159, 64, 0.9)',
                    'rgba(69, 155, 78, 0.9)',
                    'rgb(255, 98, 0)',
                    'rgba(246, 255, 0, 0.9)',
                    'rgba(255, 0, 247, 0.9)',
                    'rgba(245, 0, 0, 0.9)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)',
                    'rgba(69, 155, 78, 0.9)',
                    'rgb(255, 98, 0)',
                    'rgba(246, 255, 0, 0.9)',
                    'rgba(255, 0, 247, 0.9)',
                    'rgba(245, 0, 0, 0.9)',
                ],
                borderWidth: 1
            }
        ]
    };
    return (
        <div className='watchlist-container'>
            <div className='search-container'>
                <input
                    type='text'
                    name='search'
                    id='search'
                    placeholder='Search eg: infy, bse, nifty fut weekly, gold mcx'
                    className='search'
                />
                <span className='counts'>{watchlist.length}/50</span>
            </div>

            <ul className='list'>
                {watchlist.map((stock, index) => {
                    return (
                        <WatchLisItem stock={stock} key={index} />
                    );
                })}
            </ul>

            <DoughnutChart data={data} />
        </div>
    );
};

export default WatchList;


const WatchLisItem = ({ stock }) => {
    const [showWatchListActions, setShowWatchListActions] = useState(false);

    const handleMouseEnter = () => {
        setShowWatchListActions(true);
    };

    const handleMouseLeave = () => {
        setShowWatchListActions(false);
    };

    return (
        <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <div className='item'>
                <p className={stock.isDown ? "down" : "up"}>
                    {stock.name}
                </p>

                <div className='itemInfo'>
                    <span className='percent'>{stock.percent}</span>

                    {stock.isDown ? (
                        <KeyboardArrowDown className="down" />
                    ) : (
                        <KeyboardArrowUp className="down" />
                    )}

                    <span className='percent'>{stock.price}</span>
                </div>
            </div>

            {showWatchListActions && (
                <WatchListActions uid={stock.name} />
            )}
        </li>
    );
};


const WatchListActions = ({ uid }) => {

    const { openBuyWindow, openSellWindow } = useContext(GeneralContext);

    return (
        <span className='actions'>
            <span>
                <Tooltip
                    title="Buy (B)"
                    placement='top'
                    arrow
                    TransitionComponent={Grow}
                >
                    <button
                        className='buy'
                        onClick={() => openBuyWindow(uid)}
                    >
                        Buy
                    </button>
                </Tooltip>

                <Tooltip
                    title="Sell (S)"
                    placement='top'
                    arrow
                    TransitionComponent={Grow}
                >
                    <button
                        className='sell'
                        onClick={() => openSellWindow(uid)}
                    >
                        Sell
                    </button>
                </Tooltip>

                <Tooltip
                    title="Analytics (A)"
                    placement='top'
                    arrow
                    TransitionComponent={Grow}
                >
                    <button className='action'>
                        <BarChartOutlined className="icon" />
                    </button>
                </Tooltip>

                <Tooltip
                    title="More"
                    placement='top'
                    arrow
                    TransitionComponent={Grow}
                >
                    <button className='action'>
                        <MoreHoriz className='icon' />
                    </button>
                </Tooltip>
            </span>
        </span>
    );
};
