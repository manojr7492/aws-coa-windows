# DiscardStudioChangeSetResponseContent

The members of a change set the assistant proposed.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**change_set_id** | **str** | Change set id. | 
**turn_id** | **str** | The turn that proposed it. | [optional] 
**status** | [**StudioChangeSetStatus**](StudioChangeSetStatus.md) |  | 
**created_at** | **str** | When it was proposed. | [optional] 
**created_revision** | **float** | The revision it was checked on when it was proposed. | 
**created_by** | **str** | Who sent the message it answers. | [optional] 
**rationale** | **str** | The assistant&#39;s reason; empty when &#x60;rationaleWithheld&#x60;. | 
**rationale_withheld** | **bool** | True when the caller&#39;s grant declares &#x60;allowedMetrics&#x60; and the turn that proposed it ran with the governed metrics shown, or before turns recorded it: the reason may name them. Absent otherwise. Its &#x60;ops&#x60; and summary lines are shown as written even then, also while it is pending: they are what applying it writes into the draft. | [optional] 
**ops** | **List[object]** | Its ops, in order, as typed ops (see &#x60;StudioOpList&#x60;). | 
**summary** | **List[str]** | One line per op, in English. | 
**summary_messages** | [**List[StudioMessage]**](StudioMessage.md) | The lines of &#x60;summary&#x60; as codes with their values, in the same order, with the codes of &#x60;StudioHistoryEntry&#x60; &#x60;summaryMessages&#x60;. Absent for a change set proposed before the codes, which has only &#x60;summary&#x60;. | [optional] 
**warnings** | **List[str]** | Warnings of its dry run, in English. | 
**warning_messages** | [**List[StudioMessage]**](StudioMessage.md) | The lines of &#x60;warnings&#x60; as codes with their values, in the same order: at most the first 100, with the codes of &#x60;StudioChangeView&#x60; &#x60;warningMessages&#x60;. Absent for a change set proposed before the codes. | [optional] 
**diff_counts** | **object** | How many IRIs it adds, removes and changes per kind. | [optional] 
**applied_revision** | **float** | The revision it was applied as. | [optional] 
**applied_op_indexes** | **List[float]** | The ops that were applied. | [optional] 
**applied_by** | **str** | Who applied it. | [optional] 
**applied_at** | **str** | When it was applied. | [optional] 
**discarded_by** | **str** | Who discarded it. | [optional] 
**discarded_at** | **str** | When it was discarded. | [optional] 
**stale** | [**StudioChangeSetStale**](StudioChangeSetStale.md) |  | [optional] 

## Example

```python
from coa_control_plane_server.models.discard_studio_change_set_response_content import DiscardStudioChangeSetResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of DiscardStudioChangeSetResponseContent from a JSON string
discard_studio_change_set_response_content_instance = DiscardStudioChangeSetResponseContent.from_json(json)
# print the JSON string representation of the object
print(DiscardStudioChangeSetResponseContent.to_json())

# convert the object into a dict
discard_studio_change_set_response_content_dict = discard_studio_change_set_response_content_instance.to_dict()
# create an instance of DiscardStudioChangeSetResponseContent from a dict
discard_studio_change_set_response_content_from_dict = DiscardStudioChangeSetResponseContent.from_dict(discard_studio_change_set_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


