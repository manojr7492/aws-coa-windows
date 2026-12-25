# StudioAttribute

A datatype property shown on its class node.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**iri** | **str** | Property IRI. | 
**label** | **str** | Property label. | 
**range** | **str** | XSD range IRI; absent when the property has none. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_attribute import StudioAttribute

# TODO update the JSON string below
json = "{}"
# create an instance of StudioAttribute from a JSON string
studio_attribute_instance = StudioAttribute.from_json(json)
# print the JSON string representation of the object
print(StudioAttribute.to_json())

# convert the object into a dict
studio_attribute_dict = studio_attribute_instance.to_dict()
# create an instance of StudioAttribute from a dict
studio_attribute_from_dict = StudioAttribute.from_dict(studio_attribute_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


