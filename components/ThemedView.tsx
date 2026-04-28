import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ThemedView = ({children,style,...otherProps}) => {
  return (
    <View style={[
        {backgroundColor:"#fff"},style
    ]} {...otherProps}>
      {children}
    </View>
  )
}

export default ThemedView

const styles = StyleSheet.create({})