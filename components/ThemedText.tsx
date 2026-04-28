import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function ThemedText({children,style}) {
  return (
    <Text style={[
        {color:"#000",fontSize:15},
      
    ]} > 
    {children}
    </Text>
  )
}

const styles = StyleSheet.create({})