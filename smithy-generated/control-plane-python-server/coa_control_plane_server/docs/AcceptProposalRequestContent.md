# AcceptProposalRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ontology_id** | **str** | Target ontology ID to merge into. If omitted, uses the proposal&#39;s own ontology ID. While the namespace publishes versions of an ontology, an ID other than that ontology&#39;s is refused with 409. A target that is a foundational, uploaded or user-created ontology, or the governed metrics graph, is refused with 409 too: deploying the version would replace it. | [optional] 
**deploy** | **bool** | Deploy the published version immediately (default true). When false the version is only published. | [optional] 
**expected_revision** | **float** | Required for a proposal open in the Ontology designer: the draft revision the user reviewed. The accept publishes that revision as the whole next version; 409 &#x60;DraftConflict&#x60; when the draft moved on, 409 &#x60;ProposalNotEditable&#x60; when another accept changed the proposal first, 409 &#x60;RebaseRequired&#x60; when a newer version was published after it was built. | [optional] 

## Example

```python
from coa_control_plane_server.models.accept_proposal_request_content import AcceptProposalRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of AcceptProposalRequestContent from a JSON string
accept_proposal_request_content_instance = AcceptProposalRequestContent.from_json(json)
# print the JSON string representation of the object
print(AcceptProposalRequestContent.to_json())

# convert the object into a dict
accept_proposal_request_content_dict = accept_proposal_request_content_instance.to_dict()
# create an instance of AcceptProposalRequestContent from a dict
accept_proposal_request_content_from_dict = AcceptProposalRequestContent.from_dict(accept_proposal_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


