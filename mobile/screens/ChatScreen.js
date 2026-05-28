import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Dimensions,
} from "react-native";

import axios from "axios";

const { width } =
  Dimensions.get("window");

export default function ChatScreen({
  navigation,
  route,
}) {

  // SAFE USER EMAIL

  const userEmail =
    route?.params?.userEmail ||
    "guest";

  // STATES

  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const flatListRef = useRef();

  // LOAD CHAT HISTORY

  useEffect(() => {
    fetchHistory();
  }, []);

  // FETCH HISTORY

  const fetchHistory = async () => {

    try {

      const res = await axios.get(
        `http://localhost:5000/api/chat/${userEmail}`
      );

      const history =
        res.data.flatMap((chat) => [
          {
            id:
              chat._id + "user",
            text: chat.message,
            sender: "user",
          },

          {
            id:
              chat._id + "ai",
            text: chat.response,
            sender: "ai",
          },
        ]);

      setMessages(history);

    } catch (error) {

      console.log(error);

    }
  };

  // SEND MESSAGE

  const sendMessage = async () => {

    if (!message.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      text: message,
      sender: "user",
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const currentMessage =
      message;

    setMessage("");

    setLoading(true);

    try {

      const res =
        await axios.post(
          "http://localhost:5000/api/chat",
          {
            message:
              currentMessage,
            userEmail,
          }
        );

      const aiMessage = {
        id:
          Date.now().toString() +
          "ai",

        text:
          res.data.response,

        sender: "ai",
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);

    } catch (error) {

      console.log(error);

      const errorMessage = {
        id:
          Date.now().toString() +
          "err",

        text:
          "Server Error. Please try again.",

        sender: "ai",
      };

      setMessages((prev) => [
        ...prev,
        errorMessage,
      ]);
    }

    setLoading(false);

    setTimeout(() => {
      flatListRef.current?.scrollToEnd({
        animated: true,
      });
    }, 100);
  };

  // RENDER CHAT

  const renderItem = ({ item }) => (

    <View
      style={[
        styles.messageContainer,

        item.sender === "user"
          ? styles.userContainer
          : styles.aiContainer,
      ]}
    >

      <Text style={styles.messageText}>
        {item.text}
      </Text>

    </View>
  );

  return (

    <SafeAreaView
      style={styles.container}
    >

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
      >

        {/* HEADER */}

        <View style={styles.header}>

          <TouchableOpacity
            onPress={() =>
              navigation.goBack()
            }
          >
            <Text style={styles.back}>
              ←
            </Text>
          </TouchableOpacity>

          <View>

            <Text style={styles.headerTitle}>
              AI Assistant
            </Text>

            <Text style={styles.online}>
              {userEmail}
            </Text>

          </View>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() =>
              navigation.navigate("Login")
            }
          >
            <Text style={styles.logoutText}>
              Logout
            </Text>
          </TouchableOpacity>

        </View>

        {/* CLEAR CHAT */}

        <View style={styles.topButtons}>

          <TouchableOpacity
            style={styles.clearButton}
            onPress={() =>
              setMessages([])
            }
          >
            <Text style={styles.clearText}>
              Clear Chat
            </Text>
          </TouchableOpacity>

        </View>

        {/* EMPTY */}

        {messages.length === 0 ? (

          <View style={styles.emptyContainer}>

            <Text style={styles.robot}>
              🤖
            </Text>

            <Text style={styles.emptyTitle}>
              Welcome to AI Chat
            </Text>

            <Text style={styles.emptyText}>
              Ask anything and start chatting
            </Text>

          </View>

        ) : (

          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderItem}
            keyExtractor={(item) =>
              item.id
            }

            keyboardShouldPersistTaps="handled"

            contentContainerStyle={{
              padding: 15,
              paddingBottom: 120,
            }}

            showsVerticalScrollIndicator={false}

            onContentSizeChange={() =>
              flatListRef.current?.scrollToEnd({
                animated: true,
              })
            }
          />

        )}

        {/* LOADING */}

        {loading && (

          <View style={styles.typing}>

            <ActivityIndicator
              size="small"
              color="#fff"
            />

            <Text
              style={styles.typingText}
            >
              AI is typing...
            </Text>

          </View>
        )}

        {/* INPUT */}

        <View style={styles.inputWrapper}>

          <TextInput
            placeholder="Ask anything..."
            placeholderTextColor="#94A3B8"
            value={message}
            onChangeText={setMessage}
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.sendButton}
            onPress={sendMessage}
          >
            <Text style={styles.sendText}>
              ➤
            </Text>
          </TouchableOpacity>

        </View>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#020617",
  },

  header: {
    paddingTop:
      Platform.OS === "ios"
        ? 10
        : 35,

    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: "#0F172A",

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    borderBottomWidth: 1,
    borderBottomColor: "#1E293B",
  },

  back: {
    color: "white",
    fontSize: 26,
  },

  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },

  online: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 2,
  },

  logoutButton: {
    backgroundColor: "#DC2626",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },

  logoutText: {
    color: "white",
    fontWeight: "600",
    fontSize: 13,
  },

  topButtons: {
    paddingHorizontal: 15,
    paddingTop: 10,
  },

  clearButton: {
    backgroundColor: "#1E293B",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    alignSelf: "flex-start",
  },

  clearText: {
    color: "white",
    fontWeight: "600",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  robot: {
    fontSize: 70,
    marginBottom: 20,
  },

  emptyTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
  },

  emptyText: {
    color: "#94A3B8",
    fontSize: 16,
    marginTop: 10,
    textAlign: "center",
  },

  messageContainer: {
    maxWidth:
      width < 500
        ? "85%"
        : "70%",

    padding: 15,
    borderRadius: 18,
    marginBottom: 14,
  },

  userContainer: {
    backgroundColor: "#2563EB",
    alignSelf: "flex-end",
    borderBottomRightRadius: 5,
  },

  aiContainer: {
    backgroundColor: "#1E293B",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 5,
  },

  messageText: {
    color: "white",

    fontSize:
      width < 400
        ? 14
        : 16,

    lineHeight: 24,
  },

  typing: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 20,
    marginBottom: 10,
  },

  typingText: {
    color: "#94A3B8",
    marginLeft: 10,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F172A",
    borderRadius: 30,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#1E293B",
    margin: 12,
  },

  input: {
    flex: 1,
    color: "white",
    fontSize: 16,
    paddingVertical: 8,
  },

  sendButton: {
    backgroundColor: "#2563EB",
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  sendText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

});