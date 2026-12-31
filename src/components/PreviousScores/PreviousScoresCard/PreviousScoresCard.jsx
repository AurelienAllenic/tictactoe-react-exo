import React from 'react'

const PreviousScoresCard = ({iconAndDatas}) => {
    console.log(iconAndDatas);
    
  return (
    <div className='container_recap_element'>
        <span className="container_icon_recap">{iconAndDatas[0]}</span>
        <span className="container_info_recap">{iconAndDatas[1]}</span>
    </div>
  )
}

export default PreviousScoresCard
