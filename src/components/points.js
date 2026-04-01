function Points(props) {
    const { data, xScale, yScale, height, width, selectedStation, setSelectedStation, setTooltipX, setTooltipY } = props;
    const getColor = (selectedStation, station) => {
        return station === selectedStation ? 'red' : 'steelblue';
    };
    const getRadius = (selectedStation, station) => {
        return station === selectedStation ? 10 : 5;
    };
    
    if(data){
        const selectedPoint = selectedStation !== null ? data.find(d => d.station === selectedStation) : null;
        return (
            <g>
                {data.map((d, index) => (
                    <circle 
                        key={index} 
                        cx={xScale(d.tripdurationS)} 
                        cy={yScale(d.tripdurationE)} 
                        r={getRadius(selectedStation, d.station)} 
                        fill={getColor(selectedStation, d.station)} 
                        opacity={0.7}
                        onMouseEnter={(event) => {
                            setSelectedStation(d.station);
                            if (setTooltipX && setTooltipY) {
                                setTooltipX(event.pageX);
                                setTooltipY(event.pageY);
                            }
                        }}
                        onMouseOut={() => {
                            setSelectedStation(null);
                            if (setTooltipX && setTooltipY) {
                                setTooltipX(null);
                                setTooltipY(null);
                            }
                        }}
                    />
                ))}

                {selectedStation !== null && (
                    <g>
                        <rect 
                            x={0} y={0} width={width} height={height} 
                            fill="yellow" opacity={0.5} pointerEvents="none"
                        />
                        {selectedPoint && (
                            <circle 
                                cx={xScale(selectedPoint.tripdurationS)} 
                                cy={yScale(selectedPoint.tripdurationE)} 
                                r={10} fill="red" opacity={1} pointerEvents="none"
                            />
                        )}
                    </g>
                )}
            </g>
        );
    } else {
        return <g></g>
    }
}

export default Points;