import ThemedText from '../../components/ThemedText'
import ThemedView from '../../components/ThemedView'
import { useAuth, useSignUp } from '@clerk/expo'
import { type Href, Link, useRouter } from 'expo-router'
import React from 'react'
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Page() {
  const { signUp, errors, fetchStatus } = useSignUp()
  const { isSignedIn } = useAuth()
  const router = useRouter()

  const [emailAddress, setEmailAddress] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [code, setCode] = React.useState('')

  const handleSubmit = async () => {
    const { error } = await signUp.password({
      emailAddress,
      password,
    })
    if (error) {
      console.error(JSON.stringify(error, null, 2))
      return
    }

    if (!error) await signUp.verifications.sendEmailCode()
  }

  const handleVerify = async () => {
    await signUp.verifications.verifyEmailCode({
      code,
    })
    if (signUp.status === 'complete') {
      await signUp.finalize({
        // Redirect the user to the home page after signing up
        navigate: ({ session, decorateUrl }) => {
          if (session?.currentTask) {
            // Handle pending session tasks
            // See https://clerk.com/docs/guides/development/custom-flows/authentication/session-tasks
            console.log(session?.currentTask)
            return
          }

          const url = decorateUrl('/')
          if (url.startsWith('http')) {
            window.location.href = url
          } else {
            router.push(url as Href)
          }
        },
      })
    } else {
      // Check why the sign-up is not complete
      console.error('Sign-up attempt not complete:', signUp)
    }
  }

  if (signUp.status === 'complete' || isSignedIn) {
    return null
  }

  if (
    signUp.status === 'missing_requirements' &&
    signUp.unverifiedFields.includes('email_address') &&
    signUp.missingFields.length === 0
  ) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <ThemedView style={styles.verifyContainer}>
        {/* Phần Header cho trang Verify */}
        <View style={styles.iconContainer}>
            <Text style={{fontSize: 50}}>✉️</Text>
        </View>
        
        <ThemedText style={styles.verifyTitle}>
          Check your email
        </ThemedText>
        <Text style={styles.verifySubtitle}>
          We've sent a 6-digit verification code to {"\n"}
          <Text style={{fontWeight: 'bold', color: 'black'}}>{emailAddress}</Text>
        </Text>

        <TextInput
          style={styles.codeInput}
          value={code}
          placeholder="000000"
          placeholderTextColor="#999"
          onChangeText={(code) => setCode(code)}
          keyboardType="numeric"
          maxLength={6} 
        />

        {errors?.fields?.code && (
          <ThemedText style={styles.errorText}>{errors.fields.code.message}</ThemedText>
        )}

        <TouchableOpacity 
          disabled={fetchStatus === 'fetching'}
          onPress={handleVerify}
          style={[styles.signInButton, fetchStatus === 'fetching' && { opacity: 0.6 }]}
        >
          <Text style={styles.buttonText}>
            {fetchStatus === 'fetching' ? "Verifying..." : "Verify Account"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => signUp.verifications.sendEmailCode()}
          style={styles.resendButton}
        >
          <Text style={styles.resendText}>Didn't receive a code? <Text style={{color: 'blue', fontWeight: 'bold'}}>Resend</Text></Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.replace('/sign-up')} style={{marginTop: 20}}>
           <Text style={{color: '#666'}}>Edit Email Address</Text>
        </TouchableOpacity>
      </ThemedView>
    </SafeAreaView>
    )
  }

  return (
      <SafeAreaView style={{flex:1}}>
        <KeyboardAvoidingView style={{flex:1,}} behavior={Platform.OS==='ios' ?'padding' :'height'} > 
         
          <View style={{flex:1,backgroundColor:"lightgray"}}>
             <View style={{ flex:1, justifyContent:'center'}}>
                <Text style={{fontSize:35,fontWeight:"bold",textAlign:"center"}}>Creat Account</Text>
                <Text style={{textAlign:"center"}}>Sign up to get start with your account</Text>
               
               <View style={{backgroundColor:"white", padding:25 ,marginTop:25}}>
                 <View style={{marginVertical:20}}>
                 <ThemedText style={styles.label}>Email address</ThemedText>
                  <TextInput
                 
                   style={styles.input}
                   autoCapitalize="none"
                   value={emailAddress}
                   placeholder="Enter email"
                   placeholderTextColor="#666666"
                   onChangeText={(emailAddress) => setEmailAddress(emailAddress)}
                   keyboardType="email-address"
                 />
                 {errors.fields.emailAddress && (
                   <ThemedText style={styles.error}>{errors.fields.emailAddress.message}</ThemedText>
                 )}
               </View>
   
               <View>
                  <ThemedText style={styles.label}>Password</ThemedText>
                 <TextInput
                   style={styles.input}
                   value={password}
                   placeholder="Enter password"
                   placeholderTextColor="#666666"
                   secureTextEntry={true}
                   onChangeText={(password) => setPassword(password)}
                 />
                 {errors.fields.password && (
                   <ThemedText style={styles.error}>{errors.fields.password.message}</ThemedText>
                 )}
               </View>
    
                <View  style={{marginTop:15}}>
                  <TouchableOpacity disabled={fetchStatus==="fetching"}
                  activeOpacity={0.8} 
                  onPress={handleSubmit}
                  style={[styles.signInButton,  fetchStatus === 'fetching' && { opacity: 0.6 }]}>
                     {fetchStatus === 'fetching' ? (
                              <Text style={styles.buttonText}>Đang xử lý...</Text>
                            ) : (
                              <Text style={styles.buttonText}>Đăng ký ngay</Text>
                            )}
                  </TouchableOpacity>
   
                </View>
   
               </View>
   
   
   
             
                 <View style={styles.linkContainer}>
                         <Text>Don't have an account?</Text>
                         <Link href="/sign-up">
                             <TouchableOpacity > 
                              <Text style={{color:"blue",paddingLeft:5}}> Try Again</Text>
                             </TouchableOpacity>
                         </Link>
                 </View>
              
             
             </View>
   
                 
          </View>
        
      
      
       </KeyboardAvoidingView>
       </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
  },
  title: {
    marginBottom: 8,
  },
  label: {
    fontWeight: '600',
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#0a7ea4',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  secondaryButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  secondaryButtonText: {
    color: '#0a7ea4',
    fontWeight: '600',
  },
  linkContainer: {
    flexDirection:"row",
    textAlign:"center",
    justifyContent:"center"
  },
  error: {
    color: '#d32f2f',
    fontSize: 12,
    marginTop: -8,
  },
  debug: {
    fontSize: 10,
    opacity: 0.5,
    marginTop: 8,
  },
  signInButton: {
    backgroundColor: "blue", 
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'center',   
    justifyContent: 'center',
    marginTop: 10,
 
    elevation: 3, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
  },
 
  verifyContainer: {
    flex: 1,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  iconContainer: {
    width: 100,
    height: 100,
    backgroundColor: '#f0f0f0',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  verifyTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  verifySubtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  codeInput: {
    width: '100%',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 15,
    fontSize: 24,
    textAlign: 'center',
    letterSpacing: 10, 
    fontWeight: 'bold',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  resendButton: {
    marginTop: 25,
  },
  resendText: {
    color: '#666',
    fontSize: 14,
  },
  errorText: {
    color: 'red',
    fontSize: 13,
    marginBottom: 15,
  },
})