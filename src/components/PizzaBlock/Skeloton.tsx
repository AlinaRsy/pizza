import React from "react"
import ContentLoader from "react-content-loader"

const Skeleton = () => (
  <ContentLoader 
  className="pizza-block"
    speed={2}
    width={280}
    height={465}
    viewBox="0 0 280 465"
    backgroundColor="#f3f3f3"
    foregroundColor="#ecebeb"
  >
    <circle cx="140" cy="125" r="125" /> 
    <rect x="102" y="305" rx="0" ry="0" width="0" height="1" /> 
    <rect x="-1" y="278" rx="5" ry="5" width="280" height="24" /> 
    <rect x="0" y="314" rx="5" ry="5" width="280" height="75" /> 
    <rect x="131" y="400" rx="19" ry="19" width="145" height="42" /> 
    <rect x="3" y="400" rx="5" ry="5" width="80" height="29" />
  </ContentLoader>
)

export default Skeleton
