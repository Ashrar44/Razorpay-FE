import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Auth screens styles
  authContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  
  authTitle: {
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 30,
  },
  
  authInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 15,
    borderRadius: 6,
  },
  
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  
  passwordInput: {
    flex: 1,
    height: 45,
  },
  
  authButton: {
    backgroundColor: '#ffa726',
    padding: 15,
    borderRadius: 6,
  },
  
  authButtonText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 18,
  },
  
  authLink: {
    textAlign: 'center',
    marginTop: 15,
  },

  // Home screen styles
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  
  welcomeRow: {
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  gap: 12,
  marginBottom: 20,
},

welcomeText: {
  fontSize: 20,
  fontWeight: "600",
},

logoutText: {
  color: "red",
  fontWeight: "500",
},

selectPlanBtn: {
  borderWidth: 1,
  borderColor: "#ccc",
  padding: 14,
  borderRadius: 8,
  marginBottom: 10,
},

selectPlanText: {
  fontSize: 16,
},

planOption: {
  padding: 12,
  borderBottomWidth: 1,
  borderColor: "#eee",
},

payButton: {
  marginTop: 20,
  backgroundColor: "#4CAF50",
  padding: 14,
  borderRadius: 8,
  alignItems: "center",
},

payButtonDisabled: {
  backgroundColor: "#aaa",
},

payButtonText: {
  color: "#fff",
  fontWeight: "600",
},

  // Loading indicator
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Missing home screen styles
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },

  planTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },

  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffa726',
  },

  activePlan: {
    borderColor: '#ffa726',
    backgroundColor: '#fff8f0',
  },

  payBtn: {
    backgroundColor: '#ffa726',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },

  payText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});