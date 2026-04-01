function Bars(props) {
    const { data, xScale, yScale, height, selectedStation, setSelectedStation } = props;
    const getColor = (selectedStation, station) => {
        return station === selectedStation ? 'red' : 'steelblue';
    };

    if (data) {
        return (
            <g>
                {data.map((d, index) => (
                    <rect 
                        key={index}
                        x={xScale(d.station)}              
                        y={yScale(d.start)}                
                        width={xScale.bandwidth()}         
                        height={height - yScale(d.start)}  
                        fill={getColor(selectedStation, d.station)}
                        opacity={0.8}
                        onMouseEnter={() => setSelectedStation(d.station)}
                        onMouseOut={() => setSelectedStation(null)}
                    />
                ))}
            </g>
        );
    } else {
        return <g></g>
    }
}

export default Bars;