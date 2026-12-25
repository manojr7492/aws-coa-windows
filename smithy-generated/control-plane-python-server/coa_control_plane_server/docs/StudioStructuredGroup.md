# StudioStructuredGroup

The terms of one finding of the structured-query check.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**count** | **float** | Every term of the finding, counted. | 
**terms** | [**List[StudioStructuredTerm]**](StudioStructuredTerm.md) | The first 100 of them. | 

## Example

```python
from coa_control_plane_server.models.studio_structured_group import StudioStructuredGroup

# TODO update the JSON string below
json = "{}"
# create an instance of StudioStructuredGroup from a JSON string
studio_structured_group_instance = StudioStructuredGroup.from_json(json)
# print the JSON string representation of the object
print(StudioStructuredGroup.to_json())

# convert the object into a dict
studio_structured_group_dict = studio_structured_group_instance.to_dict()
# create an instance of StudioStructuredGroup from a dict
studio_structured_group_from_dict = StudioStructuredGroup.from_dict(studio_structured_group_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


