# OpenStudioDraftResponseContent

The state of a proposal's draft.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**proposal_id** | **str** | Proposal id. | 
**status** | **str** | Proposal status (&#x60;pending&#x60;, &#x60;updated&#x60;, &#x60;accept_failed&#x60;, &#x60;accepting&#x60;, &#x60;accepted&#x60;, ...). | 
**editable** | **bool** | True while the proposal&#39;s status (&#x60;pending&#x60;, &#x60;updated&#x60; or &#x60;accept_failed&#x60;) allows edits. | 
**revision** | **float** | Current revision; every write names it as &#x60;expectedRevision&#x60;. | 
**base_version** | **float** | Version the draft was built on; absent when there was none. | [optional] 
**head_version** | **float** | Newest published version now; absent when there is none. | [optional] 
**rebase_required** | **bool** | True when a newer version was published after the draft was built; accept needs a rebase first. | 
**ontology_id** | **str** | Ontology id the draft&#39;s versions belong to. | 
**counts** | [**StudioDraftCounts**](StudioDraftCounts.md) |  | 
**can_undo** | **bool** | True when a change set is in effect that undo would revert. | 
**can_redo** | **bool** | True when an undone change set can be applied again. | 
**opened_at** | **str** | When the draft was opened. | 
**opened_by** | **str** | Who opened the draft. | 
**updated_at** | **str** | When the draft last changed. | 
**updated_by** | **str** | Who last changed the draft. | 

## Example

```python
from coa_control_plane_server.models.open_studio_draft_response_content import OpenStudioDraftResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of OpenStudioDraftResponseContent from a JSON string
open_studio_draft_response_content_instance = OpenStudioDraftResponseContent.from_json(json)
# print the JSON string representation of the object
print(OpenStudioDraftResponseContent.to_json())

# convert the object into a dict
open_studio_draft_response_content_dict = open_studio_draft_response_content_instance.to_dict()
# create an instance of OpenStudioDraftResponseContent from a dict
open_studio_draft_response_content_from_dict = OpenStudioDraftResponseContent.from_dict(open_studio_draft_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


