# RebaseStudioDraftResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**revision** | **float** | The new revision. | 
**base_version** | **float** | The version the draft is now built on. | [optional] 
**replayed** | **float** | Ops replayed. | 
**skipped** | **List[str]** | Op ids skipped. | 
**can_undo** | **bool** | True when undo would revert the replayed ops. | 
**can_redo** | **bool** | Always false: a rebase clears redo. | 

## Example

```python
from coa_control_plane_server.models.rebase_studio_draft_response_content import RebaseStudioDraftResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of RebaseStudioDraftResponseContent from a JSON string
rebase_studio_draft_response_content_instance = RebaseStudioDraftResponseContent.from_json(json)
# print the JSON string representation of the object
print(RebaseStudioDraftResponseContent.to_json())

# convert the object into a dict
rebase_studio_draft_response_content_dict = rebase_studio_draft_response_content_instance.to_dict()
# create an instance of RebaseStudioDraftResponseContent from a dict
rebase_studio_draft_response_content_from_dict = RebaseStudioDraftResponseContent.from_dict(rebase_studio_draft_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


