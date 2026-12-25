# StudioHistoryEntry

One revision in the change history.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**revision** | **float** | Revision number. | 
**kind** | [**StudioChangeKind**](StudioChangeKind.md) |  | 
**source** | [**StudioChangeSource**](StudioChangeSource.md) |  | 
**rationale** | **str** | The assistant&#39;s reason, for an applied change set; null when &#x60;rationaleWithheld&#x60;. | [optional] 
**rationale_withheld** | **bool** | True when the caller&#39;s grant declares &#x60;allowedMetrics&#x60; and the turn that proposed the applied change set ran with the governed metrics shown, or before turns recorded it: the reason may name them. Absent otherwise. | [optional] 
**change_set_id** | **str** | The applied change set, for an assistant revision. | [optional] 
**author** | **str** | Who made it (for an assistant revision, who applied it). | [optional] 
**at** | **str** | When. | [optional] 
**summary** | **List[str]** | One line per op, in English. | 
**summary_messages** | [**List[StudioMessage]**](StudioMessage.md) | The lines of &#x60;summary&#x60; as codes with their values, in the same order: at most the first 100. Absent for a revision written before the codes, which has only &#x60;summary&#x60;. The first line of an open, undo or rebase is &#x60;OPENED_DRAFT&#x60; (&#x60;version&#x60;), &#x60;OPENED_DRAFT_NO_VERSION&#x60;, &#x60;UNDID_REVISION&#x60; (&#x60;revision&#x60;), &#x60;REBASED&#x60; (&#x60;version&#x60;) or &#x60;REBASED_NO_VERSION&#x60;. Each op has one: &#x60;ADD_CLASS&#x60; (&#x60;label&#x60;), &#x60;SET_LABEL&#x60; (&#x60;term&#x60;, &#x60;label&#x60;), &#x60;SET_COMMENT&#x60; (&#x60;term&#x60;), &#x60;CHANGE_IRI&#x60; (&#x60;term&#x60;, &#x60;newTerm&#x60;), &#x60;DELETE_CLASS_DETACH&#x60; or &#x60;DELETE_CLASS_DELETE&#x60; (&#x60;term&#x60;), &#x60;MERGE_CLASSES&#x60; (&#x60;source&#x60;, &#x60;target&#x60;), &#x60;ADD_PARENT&#x60; or &#x60;REMOVE_PARENT&#x60; (&#x60;term&#x60;, &#x60;parent&#x60;), &#x60;ADD_OBJECT_PROPERTY&#x60; (&#x60;label&#x60;, &#x60;domain&#x60;, &#x60;range&#x60;), &#x60;ADD_DATATYPE_PROPERTY&#x60; (&#x60;label&#x60;, &#x60;domain&#x60;), &#x60;UPDATE_PROPERTY&#x60; (&#x60;fields&#x60;, the changed ones among &#x60;domain&#x60;, &#x60;range&#x60;, &#x60;label&#x60; and &#x60;comment&#x60; joined by \&quot;, \&quot;, with an attribute&#39;s range named &#x60;datatype&#x60; except in lines written before; &#x60;term&#x60;), &#x60;DELETE_PROPERTY&#x60; (&#x60;term&#x60;), &#x60;REMOVE_MATCH&#x60; (&#x60;term&#x60;), &#x60;SET_EXACT_MATCH&#x60; or &#x60;SET_CLOSE_MATCH&#x60; (&#x60;term&#x60;, &#x60;target&#x60;), &#x60;REPLACE_DATATYPE&#x60; (&#x60;old&#x60;, &#x60;new&#x60;) or &#x60;RESTORE_TRIPLES&#x60;. Show the line of &#x60;summary&#x60; for a code you do not know. | [optional] 
**op_count** | **float** | Ops in the change set. | 
**target** | **float** | The revision an undo or redo acted on. | [optional] 
**warnings** | **List[str]** | Warnings recorded with it, in English. | 
**warning_messages** | [**List[StudioMessage]**](StudioMessage.md) | The lines of &#x60;warnings&#x60; as codes with their values, in the same order: at most the first 100, with the codes of &#x60;StudioChangeView&#x60; &#x60;warningMessages&#x60;. Absent for a revision written before the codes, which has only &#x60;warnings&#x60;. | [optional] 
**active** | **bool** | True when its change set is in effect (undo would revert it). | 
**undone** | **bool** | True when it was undone and can be redone. | 

## Example

```python
from coa_control_plane_server.models.studio_history_entry import StudioHistoryEntry

# TODO update the JSON string below
json = "{}"
# create an instance of StudioHistoryEntry from a JSON string
studio_history_entry_instance = StudioHistoryEntry.from_json(json)
# print the JSON string representation of the object
print(StudioHistoryEntry.to_json())

# convert the object into a dict
studio_history_entry_dict = studio_history_entry_instance.to_dict()
# create an instance of StudioHistoryEntry from a dict
studio_history_entry_from_dict = StudioHistoryEntry.from_dict(studio_history_entry_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


