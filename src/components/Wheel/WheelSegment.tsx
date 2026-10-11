import React from 'react'
import { Path, Text as SvgText, TSpan } from 'react-native-svg'
import { WheelSegment as WheelSegmentType } from '../../types'

interface WheelSegmentProps extends WheelSegmentType {
  center: number
  radius: number
  textRadius?: number
  fontSize: number
  letterOrientation: 'horizontal' | 'vertical'
}

export const WheelSegment: React.FC<WheelSegmentProps> = ({
  startAngle,
  endAngle,
  color,
  label,
  center,
  radius,
  textRadius,
  fontSize,
  letterOrientation
}) => {

  const percentage = letterOrientation === 'horizontal' ? 0.7 : 0.85
  const textRadiusValue = textRadius || radius * percentage
  
  const x1 = center + radius * Math.cos(startAngle)
  const y1 = center + radius * Math.sin(startAngle)
  const x2 = center + radius * Math.cos(endAngle)
  const y2 = center + radius * Math.sin(endAngle)
  
  const textAngle = startAngle + ((endAngle - startAngle) / 2)
  const textX = center + textRadiusValue * Math.cos(textAngle)
  const textY = center + textRadiusValue * Math.sin(textAngle)

  // Truncate label if too long
  const displayText = label.length > 15 
    ? `${label.substring(0, 15 - 1 )}...` 
    : label

  if (letterOrientation === 'horizontal') {

    return (
      <>
        <Path
          d={`
            M ${center} ${center}
            L ${x1} ${y1}
            A ${radius} ${radius} 0 0 1 ${x2} ${y2}
            Z
          `}
          fill={color}
          stroke="#fff"
          strokeWidth="2"
        />
        <SvgText
          x={textX}
          y={textY}
          fill="#fff"
          fontSize={fontSize}
          fontWeight="bold"
          textAnchor="middle"
          alignmentBaseline="middle"
          transform={`rotate(${textAngle * 180 / Math.PI + 90}, ${textX}, ${textY})`}
        >
          {displayText}
        </SvgText>
      </>
    )
  }

  return (
    <>
      <Path
        d={`
          M ${center} ${center}
          L ${x1} ${y1}
          A ${radius} ${radius} 0 0 1 ${x2} ${y2}
          Z
        `}
        fill={color}
        stroke="#fff"
        strokeWidth="2"
      />
      <SvgText
        x={textX}
        y={textY}
        fill="#fff"
        fontSize={fontSize}
        fontWeight="bold"
        textAnchor="middle"
        alignmentBaseline="middle"
        transform={`rotate(${textAngle * 180 / Math.PI + 90}, ${textX}, ${textY})`}
      >
        {displayText.split('').map((char, index) => (
                        <TSpan
                          key={index}
                          x={textX}
                          dy={index === 0 ? 0 : 14} // Spacing between letters
                        >
                          {char.toUpperCase()}
                        </TSpan>
                      ))}
      </SvgText>
    </>
  )
}