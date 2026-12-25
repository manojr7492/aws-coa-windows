# StudioConflictDetail

The `detail` of a `StudioConflictError`. Only the members its `code` names are present.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**code** | [**StudioConflictCode**](StudioConflictCode.md) |  | 
**message** | **str** | Human-readable description of the refusal. | 
**revision** | **float** | &#x60;DraftConflict&#x60;: the draft&#39;s current revision. &#x60;RebaseFailed&#x60;: the revision, which the rebase left unchanged. &#x60;ChangeSetStale&#x60;: the revision the change set was tried on. | [optional] 
**status** | **str** | &#x60;ProposalNotEditable&#x60;: the proposal&#39;s status. &#x60;ChangeSetNotPending&#x60;: the change set&#39;s status, &#x60;applied&#x60; or &#x60;discarded&#x60;. | [optional] 
**op_index** | **float** | &#x60;InvalidChange&#x60; and &#x60;ChangeSetStale&#x60;: the position of the op that does not apply. | [optional] 
**failures** | [**List[StudioRebaseFailure]**](StudioRebaseFailure.md) | &#x60;RebaseFailed&#x60;: the ops that do not replay on the newest version. | [optional] 
**turn_id** | **str** | &#x60;TurnInProgress&#x60;: the turn that is still running. | [optional] 
**base_version** | **float** | &#x60;RebaseRequired&#x60;: the version the draft was built on. | [optional] 
**head_version** | **float** | &#x60;RebaseRequired&#x60;: the newest published version. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_conflict_detail import StudioConflictDetail

# TODO update the JSON string below
json = "{}"
# create an instance of StudioConflictDetail from a JSON string
studio_conflict_detail_instance = StudioConflictDetail.from_json(json)
# print the JSON string representation of the object
print(StudioConflictDetail.to_json())

# convert the object into a dict
studio_conflict_detail_dict = studio_conflict_detail_instance.to_dict()
# create an instance of StudioConflictDetail from a dict
studio_conflict_detail_from_dict = StudioConflictDetail.from_dict(studio_conflict_detail_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


