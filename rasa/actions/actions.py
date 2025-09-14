from rasa_sdk import Action, Tracker
from rasa_sdk.executor import CollectingDispatcher
import cohere

class ActionHealthQuery(Action):

    def name(self):
        return "action_health_query"

    def run(self, dispatcher: CollectingDispatcher,
            tracker: Tracker,
            domain: dict):

        user_message = tracker.latest_message.get("text")

        # 🔑 Directly use your API key here
        co = cohere.Client("ITE0ibNUnZ3QNdj9VlRoBfnudS8SXS4wCtitYprx")

        try:
            # ✅ Correct usage of Cohere Chat API
            response = co.chat(
                model="command-r-plus",   # Cohere's latest chat model
                message=user_message
            )

            bot_reply = response.text
            dispatcher.utter_message(text=bot_reply)

        except Exception as e:
            dispatcher.utter_message(text=f"⚠️ Error with Cohere API: {e}")

        return []
