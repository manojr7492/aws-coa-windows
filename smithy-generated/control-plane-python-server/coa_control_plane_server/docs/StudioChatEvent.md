# StudioChatEvent

One step of the chat. `type` decides which of the optional fields are set.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**seq** | **float** | Position in the chat; increases across all turns of the proposal. | 
**turn_id** | **str** | The turn it belongs to. | 
**type** | [**StudioChatEventType**](StudioChatEventType.md) |  | 
**at** | **str** | When it was written. | [optional] 
**text** | **str** | The message, the assistant&#39;s text while it worked, or its answer (Markdown). | [optional] 
**author** | **str** | Who sent the message (&#x60;user_message&#x60;). | [optional] 
**selection** | [**List[StudioSelectedTerm]**](StudioSelectedTerm.md) | The terms selected when the message was sent (&#x60;user_message&#x60;). | [optional] 
**tool** | **str** | Tool name (&#x60;tool_call&#x60;, &#x60;tool_result&#x60;). | [optional] 
**input** | **str** | One-line summary of the tool&#39;s arguments (&#x60;tool_call&#x60;). | [optional] 
**status** | **str** | &#x60;success&#x60; or &#x60;error&#x60; for a &#x60;tool_result&#x60;; the turn&#39;s status for &#x60;turn_ended&#x60;. | [optional] 
**summary** | **str** | One-line account of a tool&#39;s result (&#x60;tool_result&#x60;). | [optional] 
**change_set_id** | **str** | The proposed change set (&#x60;change_set&#x60;). | [optional] 
**op_summaries** | **List[str]** | One line per op of the proposed change set (&#x60;change_set&#x60;), in English. | [optional] 
**op_summary_messages** | [**List[StudioMessage]**](StudioMessage.md) | The lines of &#x60;opSummaries&#x60; as codes with their values, in the same order, with the codes of &#x60;StudioHistoryEntry&#x60; &#x60;summaryMessages&#x60; (&#x60;change_set&#x60;). Absent for an event written before the codes. | [optional] 
**message** | **str** | Why the turn ended limited or failed (&#x60;turn_ended&#x60;), in English. | [optional] 
**message_code** | **str** | The sentence of &#x60;message&#x60; as a code (&#x60;turn_ended&#x60;). With status &#x60;limited&#x60;: &#x60;TURN_LIMITED&#x60; (the turn reached its tool or time budget), &#x60;MESSAGE_BLOCKED&#x60; (the content filter blocked the message or the terms sent with it, so the assistant did not answer) or &#x60;QUESTION_BLOCKED&#x60; (the content filter blocked the competency question of a check, so the assistant did not check it). With status &#x60;failed&#x60;: &#x60;TURN_FAILED&#x60; (the turn stopped on an error) or &#x60;TURN_STOPPED&#x60; (its worker stopped without ending it). Show &#x60;message&#x60; for a code you do not know. Absent for a completed turn, and for an event written before the codes. | [optional] 
**language** | [**StudioQueryLanguage**](StudioQueryLanguage.md) |  | [optional] 
**target** | [**StudioQueryTarget**](StudioQueryTarget.md) |  | [optional] 
**query** | **str** | The query text (&#x60;query&#x60;). | [optional] 
**row_count** | **float** | Rows the query returned, at most 1,000 (&#x60;query&#x60;). | [optional] 
**questions** | [**List[StudioSuggestedQuestion]**](StudioSuggestedQuestion.md) | The suggested questions, 1 to 5, none of them one the namespace had when they were suggested (&#x60;question_suggestions&#x60;). | [optional] 
**withheld** | **bool** | True on a &#x60;user_message&#x60;, &#x60;thinking&#x60;, &#x60;tool_call&#x60;, &#x60;tool_result&#x60;, &#x60;query&#x60;, &#x60;answer&#x60; or &#x60;question_suggestions&#x60; event when the caller&#39;s grant declares &#x60;allowedMetrics&#x60; and the turn ran with the governed metrics shown, or before turns recorded it: what its sender and the assistant wrote may name them, so its &#x60;text&#x60;, &#x60;input&#x60;, &#x60;summary&#x60; or &#x60;query&#x60; is empty, or its &#x60;questions&#x60; list. Absent otherwise. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_chat_event import StudioChatEvent

# TODO update the JSON string below
json = "{}"
# create an instance of StudioChatEvent from a JSON string
studio_chat_event_instance = StudioChatEvent.from_json(json)
# print the JSON string representation of the object
print(StudioChatEvent.to_json())

# convert the object into a dict
studio_chat_event_dict = studio_chat_event_instance.to_dict()
# create an instance of StudioChatEvent from a dict
studio_chat_event_from_dict = StudioChatEvent.from_dict(studio_chat_event_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


