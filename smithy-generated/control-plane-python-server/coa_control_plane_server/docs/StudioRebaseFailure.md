# StudioRebaseFailure

An op a rebase could not replay on the newest version.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**op_id** | **str** | The op&#39;s id; pass it in &#x60;skipOps&#x60; to rebase without the op. | 
**op** | **object** | The op as it was stored, a JSON object whose &#x60;op&#x60; names its kind. | 
**error** | **str** | Why the op does not replay. | 

## Example

```python
from coa_control_plane_server.models.studio_rebase_failure import StudioRebaseFailure

# TODO update the JSON string below
json = "{}"
# create an instance of StudioRebaseFailure from a JSON string
studio_rebase_failure_instance = StudioRebaseFailure.from_json(json)
# print the JSON string representation of the object
print(StudioRebaseFailure.to_json())

# convert the object into a dict
studio_rebase_failure_dict = studio_rebase_failure_instance.to_dict()
# create an instance of StudioRebaseFailure from a dict
studio_rebase_failure_from_dict = StudioRebaseFailure.from_dict(studio_rebase_failure_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


