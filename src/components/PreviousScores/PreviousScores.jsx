import { FaRegCalendarCheck } from "react-icons/fa";
import { GiBroadsword } from "react-icons/gi";
import { FaCrown } from "react-icons/fa";
import { FaEquals } from "react-icons/fa";
import PreviousScoresCard from "./PreviousScoresCard/PreviousScoresCard";
import "./previousScores.scss"

const PreviousScores = ({datas}) => {
  console.log(datas);
  
  return (
    <div className='container_previous_scores'>
      <h2>Récapitulatif des parties</h2>
      <div className="container_cards">
        {
          datas.map((data, index) => {
            return(
              <div className='container_recap_game' key={index}>
                <PreviousScoresCard iconAndDatas={[<FaRegCalendarCheck />, data.date]} />
                <PreviousScoresCard iconAndDatas={[<GiBroadsword />, <>{data.players[0]} VS {data.players[1]}</>]} />
                {data.winner ? (
                  <PreviousScoresCard iconAndDatas={[<FaCrown />, <>{data.winner}</>]} />
                ) : <PreviousScoresCard iconAndDatas={[<FaEquals  />, <>Match nul</>]} />}
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default PreviousScores
