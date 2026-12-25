# StudioConflictErrorResponseContent

Returned with HTTP 409 when the Ontology designer refuses a request in the current state of the draft, the proposal or the namespace. The engine sends it in its FastAPI error wrapper, so the fields are under `detail`: `{\"detail\": {\"code\": \"DraftConflict\", \"message\": \"...\", \"revision\": 7}}`. Each operation lists the codes it can return.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**detail** | [**StudioConflictDetail**](StudioConflictDetail.md) |  | 

## Example

```python
from coa_control_plane_server.models.studio_conflict_error_response_content import StudioConflictErrorResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of StudioConflictErrorResponseContent from a JSON string
studio_conflict_error_response_content_instance = StudioConflictErrorResponseContent.from_json(json)
# print the JSON string representation of the object
print(StudioConflictErrorResponseContent.to_json())

# convert the object into a dict
studio_conflict_error_response_content_dict = studio_conflict_error_response_content_instance.to_dict()
# create an instance of StudioConflictErrorResponseContent from a dict
studio_conflict_error_response_content_from_dict = StudioConflictErrorResponseContent.from_dict(studio_conflict_error_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


