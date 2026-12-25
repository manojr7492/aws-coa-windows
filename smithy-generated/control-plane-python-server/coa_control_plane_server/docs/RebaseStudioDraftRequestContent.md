# RebaseStudioDraftRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**expected_revision** | **float** | The revision on screen. | 
**skip_ops** | **List[str]** | Op ids (&#x60;\&quot;{revision}:{index}\&quot;&#x60;) not to replay, at most 1000. | [optional] 

## Example

```python
from coa_control_plane_server.models.rebase_studio_draft_request_content import RebaseStudioDraftRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of RebaseStudioDraftRequestContent from a JSON string
rebase_studio_draft_request_content_instance = RebaseStudioDraftRequestContent.from_json(json)
# print the JSON string representation of the object
print(RebaseStudioDraftRequestContent.to_json())

# convert the object into a dict
rebase_studio_draft_request_content_dict = rebase_studio_draft_request_content_instance.to_dict()
# create an instance of RebaseStudioDraftRequestContent from a dict
rebase_studio_draft_request_content_from_dict = RebaseStudioDraftRequestContent.from_dict(rebase_studio_draft_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


