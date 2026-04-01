


function YAxis(props){
    const { yScale, height, axisLable } = props;
    
    if(yScale){
        const isLinear = typeof yScale.domain()[0] === 'number';
        const ticks = isLinear ? yScale.ticks() : yScale.domain();
        return (
            <g>
                <line x1={0} y1={0} x2={0} y2={height} stroke="black" />
                {ticks.map((tickValue, index) => {
                    const yPos = isLinear ? yScale(tickValue) : yScale(tickValue) + yScale.bandwidth() / 2;
                    return (
                        <g key={index} transform={`translate(0, ${yPos})`}>
                            <line x2={-5} stroke="black" />
                            <text style={{textAnchor: 'end', fontSize: '12px'}} x={-10} dy=".32em">
                                {tickValue}
                            </text>
                        </g>
                    );
                })}
                <text 
                    style={{ textAnchor:'end', fontSize:'15px' }} 
                    transform={`translate(20, 0)rotate(-90)`}
                >
                    {axisLable}
                </text>
            </g>
        );
    } else {
        return <g></g>
    }

}

export default YAxis